import { useEffect, useState } from "react";
import { TableClientsComponent } from "../components/table-clients.component";
import { FilterClientsComponent } from "../components/filter-clients.component";
import { useClients } from "../hooks/use-search-clients.hook";
import { Button } from "primereact/button";
import { useAppState } from "@contexts/app-state.context";
import { useIonRouter } from "@ionic/react";

export const ClientsSearchContainer = () => {
  const router = useIonRouter();
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const [visible, setVisible] = useState<boolean>(false);
  const {
    isPendingClientsPaginated,
    useFormFilterClients,
    clientsPaginated,
    allClientTypes,
    onCleanFilterClients,
    onSubmitFilterClients,
    mutateDeleteClient,
    mutateActiveClient,
  } = useClients();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Tabla de clientes",
      titlesPath: [{ title: "Clientes" }],
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push("/clients/create")}
          />
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Filtrar"
            icon="pi-filter"
            onClick={() => setVisible(!visible)}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="flex flex-col justify-between gap-4">
      <FilterClientsComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        allClientTypes={allClientTypes}
        onSubmitFilterClients={onSubmitFilterClients}
        onCleanFilterClients={onCleanFilterClients}
        useFormFilterClients={useFormFilterClients}
      />
      <TableClientsComponent
        onSubmitFilterClients={onSubmitFilterClients}
        mutateDeleteClient={mutateDeleteClient}
        mutateActiveClient={mutateActiveClient}
        clientsPaginated={clientsPaginated}
        isPendingClientsPaginated={isPendingClientsPaginated}
      />
    </div>
  );
};
