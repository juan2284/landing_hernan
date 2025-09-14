import Separator from "@/components/global/Separator";


export default function PrincipalView() {
  return (
    <>
      <section className="flex flex-col justify-center items-center">

        <article className="w-full bg-black bg-[url('/pattern5.png')] bg-cover">

          <section className="w-full h-[100vh] flex flex-col justify-start items-center pt-10">
            <img src="icon3.png" alt="" className="w-1/3 mx-auto" />
          </section>
        </article>

        <article className="w-full bg-[url('/pattern5.png')] bg-cover" id="nosotros">
          <Separator />

          <h2 className="w-1/2 md:w-1/3 p-5 mt-10 ms-2 font-bold uppercase text-3xl md:text-5xl lg:text-7xl text-emerald-500 font-oswald border-b border-b-emerald-700">Sobre Nosotros</h2>

          <section className="w-4/5 bg-white/80 px-5 pt-5 pb-28 mt-10 rounded-lg mx-auto flex flex-col md:flex-row justify-center items-start gap-5 shadow-xl">
            <div className="w-full md:w-1/2">
              <p className="w-full font-roboto text-justify">Lorem ipsum, dolor sit amet consectetur adipisicing elit. A, voluptas aspernatur. Accusamus rerum autem expedita nemo quos eaque accusantium numquam ipsa non quo cupiditate, ratione quae quis cum adipisci reiciendis.</p>

              <p className="w-full font-roboto text-justify mt-5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus fuga blanditiis necessitatibus rerum distinctio maxime ad numquam. Consequuntur, totam reprehenderit nisi, tenetur sint sit, enim corporis quos cupiditate assumenda quisquam.</p>

              <p className="w-full font-roboto text-justify mt-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore delectus, numquam eligendi repellendus cumque, praesentium optio corporis excepturi at autem cum hic repellat quia earum illum fuga? Quisquam, minima dolor!</p>
            </div>

            <img src="flyer.jpg" alt="flyer" className="w-full md:w-1/2 rounded-lg" />
          </section>
        </article>

        <article className="w-full bg-[url('/pattern5.png')] bg-cover" id="servicios">
          <Separator />

          <h2 className="w-1/2 md:w-1/3 p-5 mt-10 ms-2 font-bold uppercase text-xl md:text-2xl lg:text-4xl text-emerald-500 font-oswald border-b border-b-emerald-700">Nuestros Productos y Servicios</h2>

          <section className="w-4/5 bg-white/80 px-5 pt-5 pb-28 mt-10 rounded-lg mx-auto flex flex-col md:flex-row justify-center items-start gap-5 shadow-xl">

          </section>
        </article>
      </section>
    </>
  );
};