// 검색 제목과 안내 글은 이 서비스 페이지에만 적용합니다.
// service.name을 바꾸면 노선(/routes) 페이지의 제목까지 달라지므로 건드리지 않습니다.
export const ktxGuideMeta = {
  title: 'KTX택배 당일배송 이용 가이드: 보내는 방법, 받는 방법, 비용',
  description:
    'KTX택배 당일배송을 위해 보내는 방법과 받는 방법, 비용이 정해지는 기준을 정리했습니다. 역에 가기 어려우면 출발지 픽업부터 도착지 배송까지 연결해 드립니다.',
  heroTitle: 'KTX택배',
  heroAccent: '당일배송 이용 가이드',
  heroDescription:
    '오늘 보내서 오늘 받아야 할 때 알아 둘 내용을 쉽게 정리했습니다. 역에 가기 어려우면 기사가 문앞에서 받아 도착지까지 전해 드립니다.',
  image: {
    src: encodeURI('/service-banners/KTX택배-이용-가이드.jpg'),
    alt: 'KTX택배 당일배송 이용 가이드, 제이복합물류 1661-0122',
  },
};

const STEP_IMAGES_READY = true;

const sections: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: 'KTX택배 보내는 방법',
    paragraphs: [
      '직접 보내실 때는 물건을 포장해 출발역의 KTX택배 접수처로 가져가 접수합니다. 받는 분 이름과 연락처, 도착역 이름을 미리 적어 가시면 빠릅니다.',
      '역에 가기 어려우면 기사가 문앞에서 물건을 받아 대신 접수해 드립니다. 접수가 끝나면 접수 내용을 받는 분께 전해 주세요.',
    ],
  },
  {
    heading: 'KTX택배 받는 방법',
    paragraphs: [
      '도착역에서 직접 찾거나, 받는 분 주소까지 배송을 맡기실 수 있습니다.',
      '직접 찾으실 때는 접수 내용에 적힌 도착역 이름과 접수번호를 먼저 확인하세요. 같은 도시에 역이 여러 곳인 경우가 있어 다른 역으로 가시는 일이 생깁니다.',
    ],
  },
  {
    heading: 'KTX택배 당일배송도 되나요?',
    paragraphs: [
      '접수한 뒤 이용할 수 있는 KTX택배편이 남아 있으면 당일배송이 가능합니다. 구간마다 운영 여부와 접수 마감이 달라서, 급한 물건일수록 일찍 문의하시는 것이 좋습니다.',
      '오늘 안에 맞추기 어려우면 고속버스택배나 차량 직배송처럼 다른 방법을 함께 안내해 드립니다.',
    ],
  },
  {
    heading: '비용은 어떻게 정해지나요?',
    paragraphs: [
      'KTX택배 운임, 출발지 픽업, 도착지 배송 세 가지로 나누어 보시면 쉽습니다. 역까지 직접 가져가고 직접 찾으시면 KTX택배 운임만 듭니다.',
      '물건 크기와 무게, 주소, 접수 시각에 따라 요금이 달라집니다. 출발지와 도착지, 물건 사진을 준비해 1661-0122로 문의해 주세요.',
    ],
  },
  {
    heading: '언제 받을 수 있나요?',
    paragraphs: [
      '열차가 달리는 시간만 보시면 안 됩니다. 픽업, 역 접수, 열차 편을 기다리는 시간, 도착한 뒤 배송까지 모두 더해야 합니다.',
      '그래서 "얼마나 걸리나요?"보다 "언제까지 꼭 받아야 합니다"라고 알려 주시는 편이 정확합니다. KTX택배로 맞추기 어려우면 고속버스택배나 차량 직배송과 비교해 안내합니다.',
    ],
  },
  {
    heading: '보내기 전에 확인할 물건',
    paragraphs: [
      '깨지기 쉬운 물건, 냉장 식품, 액체, 배터리가 든 물건, 병원 검체는 접수처마다 받는 기준이 다르니 접수 전에 꼭 물어보세요. 현금과 귀중품은 보내지 않는 것이 좋습니다.',
      '상자는 빈 공간을 채워 흔들리지 않게 하고, 손잡이나 바퀴처럼 튀어나온 부분은 고정해 주세요.',
    ],
  },
];

const steps = [
  {
    file: 'KTX택배-1-문앞-픽업',
    alt: '기사가 사무실 입구에서 KTX택배로 보낼 상자를 받는 모습',
    title: '문앞 픽업',
    text: '기사가 보내는 곳으로 가서 물건을 받습니다.',
  },
  {
    file: 'KTX택배-2-역-접수',
    alt: '기사가 KTX역 접수대에 상자를 접수하는 모습',
    title: '역 접수',
    text: 'KTX택배 접수처에 접수해 열차에 싣습니다.',
  },
  {
    file: 'KTX택배-3-도착역-인수',
    alt: '기사가 도착역 승강장에서 KTX택배 상자를 인수하는 모습',
    title: '도착역 인수',
    text: '도착역에서 물건을 인수합니다.',
  },
  {
    file: 'KTX택배-4-문앞-배송',
    alt: '기사가 현관 앞에서 받는 분에게 상자를 건네는 모습',
    title: '문앞 배송',
    text: '받는 분이 계신 곳까지 전해 드립니다.',
  },
];

const choices = [
  ['직접 접수, 직접 찾기', '역의 접수처가 가깝고 비용을 아끼고 싶을 때'],
  ['픽업만 맡기기', '보내는 분이 자리를 비우기 어려울 때'],
  ['배송만 맡기기', '받는 분이 역에 가기 어려울 때'],
  ['문앞에서 문앞까지', '보내는 분과 받는 분 모두 움직이기 어려울 때'],
];

export function KtxGuide() {
  return (
    <section
      className="bg-white px-5 py-14 sm:py-20"
      aria-labelledby="ktx-guide"
    >
      <div className="mx-auto max-w-[900px]">
        <h2
          id="ktx-guide"
          className="text-3xl font-black tracking-[-.04em] sm:text-4xl"
        >
          처음 이용하신다면 순서대로 보세요
        </h2>
        <p className="mt-5 leading-8 text-[#475467]">
          KTX택배는 KTX 열차편으로 물건을 다른 도시의 역까지 보내는
          방법입니다. 처음 이용하시는 분이 자주 묻는 내용을 순서대로
          정리했습니다.
        </p>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.file}>
              {STEP_IMAGES_READY ? (
                <img
                  src={encodeURI(`/service-banners/${step.file}.jpg`)}
                  alt={step.alt}
                  width={900}
                  height={900}
                  loading="lazy"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-[#edf3ff] text-5xl font-black text-[#1b4dff]">
                  {index + 1}
                </div>
              )}
              <p className="mt-3 font-black">{step.title}</p>
              <p className="mt-1 leading-7 text-[#475467]">{step.text}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-10 text-xl font-black">나에게 맞는 이용 방법</h3>
        <dl className="mt-4 divide-y divide-[#dce5f0] rounded-2xl border border-[#dce5f0]">
          {choices.map(([name, when]) => (
            <div key={name} className="px-5 py-4 sm:flex sm:gap-6">
              <dt className="font-black sm:w-48 sm:shrink-0">{name}</dt>
              <dd className="mt-1 leading-7 text-[#475467] sm:mt-0">{when}</dd>
            </div>
          ))}
        </dl>
        {sections.map((section) => (
          <div key={section.heading} className="mt-10">
            <h3 className="text-xl font-black">{section.heading}</h3>
            <div className="mt-4 space-y-4 leading-8 text-[#475467]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
