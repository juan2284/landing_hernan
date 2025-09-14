
export default function Separator() {
  return (
    <>
      <div className="relative w-full h-0">
        <div className="absolute bottom-0 left-0 w-0 h-0 border-solid border-b-[100px] lg:border-b-[200px] border-r-[100vw] border-b-emerald-100 border-r-transparent"></div>
      </div>
      <div className="w-full h-0">
        <div className="w-0 h-0 border-solid border-t-[100px] lg:border-t-[200px] border-l-[100vw] border-t-emerald-100 border-l-transparent">
        </div>
      </div>
    </>
  );
};