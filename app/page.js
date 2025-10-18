import Feeds from "./components/Feeds";
import Rightbar from "./components/Sidebar/Rightbar";
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar";

export default function Home() {
  return (
    <>
      <Topbar/>
      <main className="flex">
        <Sidebar/>
        <Feeds/>
        <Rightbar/>

      </main>
    </>
  );
}
