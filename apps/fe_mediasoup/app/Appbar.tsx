import { signOut, signIn, useSession } from "next-auth/react";
import Image from "next/image";

export default function Appbar() {
  const { data: Session, status } = useSession();

  return (
    <div className="w-full bg-blue-700 absolute top-0 flex items-center justify-between rounded-b-2xl h-20 bg-gradient-to-r from-gray-600 to-blue-800 p-6 z-100">
      {Session?.user?.image && (
        <div className="flex gap-5">
          <Image
            src={`${Session?.user?.image}`}
            alt="test image"
            width={50}
            height={50}
            className="rounded-full"
          />
          <span className="bg-black/20 text-center rounded-2xl items-center flex text-white p-2">
            {Session?.user?.name}
          </span>
        </div>
      )}
      <div className="flex justify-center items-center gap-10 ">
        {status !== "authenticated" && (
          <button
            className="rounded-2xl text-white bg-black px-5 py-1 cursor-pointer relative right-5"
            onClick={() => signIn()}
          >
            Signin
          </button>
        )}
        {status === "authenticated" && (
          <button
            className="rounded-2xl text-white bg-black px-5 py-1 cursor-pointer relative right-5"
            onClick={() => signOut()}
          >
            Signout
          </button>
        )}
      </div>
    </div>
  );
}
