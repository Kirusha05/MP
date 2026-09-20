import { LoaderIcon } from "lucide-react";
import Logo from "./Logo";

export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-neutral flex flex-col gap-10 items-center justify-center z-50">
      <Logo className="h-60" />
      <LoaderIcon className="ml-4 animate-spin" />
    </div>
  );
};