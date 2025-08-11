import DailyList from "@/components/section/DailyList";
import TipsCard from "@/components/widget/TipsCard";
import ExpensesList from "@/components/section/ExpensesList";

export default function Home() {
  return (
    <main className="font-sans w-9/12 rounded-3xl bg-white absolute top-8 right-8 mb-8 h-max">
      <div className="flex w-full h-full justify-between rounded-3xl">
        <DailyList/>
        <div className="bg-[#F9FAFC] rounded-r-3xl p-8 w-1/3 h-full flex flex-col justify-between">
          <h3 className="text-2xl font-semibold">Where your money go?</h3>
          <ExpensesList/>
          <TipsCard/>
        </div>
      </div>
    </main>
  );
}
