import UserAvatar from "./UserAvatar";

const Profile = () => {
  const name = "Mbaza Ubutabera";
  const title = "Legal topics";

  return (
    <div className="flex gap-4 items-center text-white">
      <UserAvatar name={name} />
      <div className="">
        <div className="text-xl font-semibold">{name}</div>
        <div className="text-white/70">{title}</div>
      </div>
    </div>
  );
};

export default Profile;
