import { ProfileEditContainer } from './containers/profile-edit.container';

export async function generateStaticParams() {
  return [];
}

const ProfileEditPage = () => {
  return <ProfileEditContainer />;
};

export default ProfileEditPage;
