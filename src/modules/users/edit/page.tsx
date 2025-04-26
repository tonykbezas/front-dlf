import { useParams } from "react-router";
import { EditUserProfileContainer } from "./containers/edit-user-profile.container";

const EditUserPage = () => {
  const params = useParams<{ id: string }>();

  if (params.id) {
    return <EditUserProfileContainer userId={params.id} />;
  } else {
    return <EditUserProfileContainer />;
  }
};

export default EditUserPage;
