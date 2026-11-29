
const UserAvatar = ({ name }: { name: string; }) => {
  return (
    <div className="flex font-semibold text-black rounded-2xl items-center justify-center bg-main  text-2xl w-14 h-14">
      {name.charAt(0)}
    </div>
  )
}

export default UserAvatar