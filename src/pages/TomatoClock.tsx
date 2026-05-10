import { useState, useEffect } from "react";

function TomatoClock(){
  const [timeLeft, setTimeLeft] = useState<number>(
    Number(import.meta.env.VITE_DEFAULT_TIME) || 1500,
  );
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let timer: number | undefined;
    if (isActive && timeLeft > 0) {
      timer = window.setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      alert("時間到！休息一下吧！");
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative flex h-screen items-center justify-center bg-background text-foreground transition-colors duration-500 font-sans">
      <div className="w-[300px] rounded-xl bg-card p-8 text-center shadow-2xl border border-border transition-colors duration-500">
        <h1 className="text-2xl font-bold text-card-foreground">專注時間</h1>

        <div className="my-6 text-6xl font-black text-primary tabular-nums">
          {formatTime(timeLeft)}
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`flex-1 rounded-lg px-6 py-3 text-primary-foreground transition-colors font-medium ${
              isActive ? "bg-destructive" : "bg-primary"
            }`}
          >
            {isActive ? "暫停" : "開始計時"}
          </button>

          <button
            onClick={() => {
              setIsActive(false);
              setTimeLeft(1500);
            }}
            className="rounded-lg bg-muted px-6 py-3 text-muted-foreground transition-colors hover:bg-muted/80 font-medium"
          >
            重置
          </button>
        </div>
      </div>
    </div>
  );
}

export default TomatoClock;
