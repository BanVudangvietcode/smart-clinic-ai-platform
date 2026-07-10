export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-16 sm:px-10 lg:px-12">
      <section className="flex flex-1 flex-col justify-center gap-12">
        <div className="max-w-4xl space-y-6">
          <p className="w-fit rounded-full bg-[#EDF3EC] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[#346538]">
            Smart Clinic Workspace
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-[#111111] sm:text-6xl">
            Nền tảng quản lý phòng khám sẵn sàng mở rộng.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-[#787774] sm:text-lg">
            Cấu trúc frontend đã được chuẩn bị cho lịch hẹn, hồ sơ bệnh nhân,
            vận hành phòng khám và tích hợp API Spring Boot.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "UI atoms",
              description: "Button, Input, Badge và các thành phần nền tảng.",
            },
            {
              title: "Clinic blocks",
              description: "Bảng lịch hẹn, thẻ bệnh nhân và khối nghiệp vụ.",
            },
            {
              title: "Shared lib",
              description: "API client, cấu hình backend và hàm tiện ích.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-[#EAEAEA] bg-white p-6"
            >
              <h2 className="text-base font-semibold text-[#111111]">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#787774]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
