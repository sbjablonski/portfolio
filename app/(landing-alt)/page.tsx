import { HomeBio } from "@/components/home/HomeBio";
import { HomeClients } from "@/components/home/HomeClients";

export default function HomePage() {
  return (
    <>
      <HomeBio tone="light" />
      <HomeClients />
    </>
  );
}
