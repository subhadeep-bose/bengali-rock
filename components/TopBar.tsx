import Clock from "@/components/Clock";
import ListenerCount from "@/components/ListenerCount";
import SocialLinks from "@/components/SocialLinks";

export default function TopBar() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-10 grid grid-cols-3 items-start
        pl-[max(1rem,env(safe-area-inset-left))]
        pr-[max(1rem,env(safe-area-inset-right))]
        pt-[max(1rem,env(safe-area-inset-top))]"
    >
      <div className="justify-self-start">
        <Clock />
      </div>
      <div className="justify-self-center">
        <ListenerCount />
      </div>
      <div className="justify-self-end">
        <SocialLinks />
      </div>
    </div>
  );
}
