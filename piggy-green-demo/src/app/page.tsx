export default function Home() {
  return null;
}

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return {
    redirect: { destination: "/(marketing)", permanent: false },
  } as any;
}
