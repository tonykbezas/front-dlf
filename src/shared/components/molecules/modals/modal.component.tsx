import { IonRouterLink } from '@ionic/react';
import { Block, Button, Sheet, Toolbar } from 'konsta/react';

const ModalComponent = ({ sheetOpened, setSheetOpened }: any) => {
  return (
    <Sheet backdrop={true} className="!top-0 !left-0 !translate-y-0" opened={sheetOpened} onBackdropClick={() => setSheetOpened(false)}>
      <Toolbar top>
        <div className="left" />
        <div className="right">
          <IonRouterLink onClick={() => setSheetOpened(false)} href={''}>
            Done
          </IonRouterLink>
        </div>
      </Toolbar>
      <Block>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Harum ad excepturi nesciunt
          nobis aliquam. Quibusdam ducimus neque necessitatibus, molestias cupiditate velit nihil
          alias incidunt, excepturi voluptatem dolore itaque sapiente dolores!
        </p>
        <div className="mt-4">
          <Button onClick={() => setSheetOpened(false)}>Action</Button>
        </div>
      </Block>
    </Sheet>
  );
};

export default ModalComponent;
