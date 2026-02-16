import BattleManager from "./components/BattleManager";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <center>
        <h1 className="text-3xl font-bold mb-8">Agent Arena</h1>
      </center>
      <BattleManager />
    </main>
  );
}