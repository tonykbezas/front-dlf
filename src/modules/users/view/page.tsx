import { useParams } from "react-router";
import { UserProfileContainer } from "./containers/user-profile.container";

const ProfilePage = () => {
  const params = useParams<{ id: string }>();

  if (params.id) {
    return <UserProfileContainer userId={params.id} />;
  } else {
    return <UserProfileContainer/>;
  }
};

export default ProfilePage;
