// 검색 제목과 안내 글은 이 서비스 페이지에만 적용합니다.
// service.name을 바꾸면 노선(/routes) 페이지의 제목까지 달라지므로 건드리지 않습니다.
export const expressBusGuideMeta = {
  title: '고속버스택배 당일배송 이용 가이드: 보내는 방법, 받는 방법, 비용',
  description:
    '고속버스택배 당일배송을 위해 보내는 방법과 받는 방법, 비용이 정해지는 기준을 정리했습니다. 터미널에 가기 어려우면 문앞 픽업부터 문앞 배송까지 연결해 드립니다.',
  heroTitle: '고속버스택배',
  heroAccent: '당일배송 이용 가이드',
  heroDescription:
    '오늘 보내서 오늘 받아야 할 때 알아 둘 내용을 쉽게 정리했습니다. 터미널에 가기 어려우면 기사가 문앞에서 받아 문앞까지 전해 드립니다.',
  image: {
    src: encodeURI('/service-banners/고속버스택배-이용-가이드.jpg'),
    alt: '고속버스택배 당일배송 이용 가이드, 보내기와 터미널 접수, 받기 순서',
  },
};

const sections: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: '고속버스택배 보내는 방법',
    paragraphs: [
      '직접 보내실 때는 물건을 포장해 터미널 수화물 접수처로 가져가 접수합니다. 받는 분 이름과 연락처, 도착 터미널 이름을 미리 적어 가시면 빠릅니다.',
      '터미널에 가기 어려우면 기사가 문앞에서 물건을 받아 대신 접수해 드립니다. 접수가 끝나면 접수증 내용을 받는 분께 전해 주세요.',
    ],
  },
  {
    heading: '고속버스택배 받는 방법',
    paragraphs: [
      '도착 터미널에서 직접 찾거나, 받는 분 주소까지 배송을 맡기실 수 있습니다.',
      '직접 찾으실 때는 접수증에 적힌 터미널 이름과 접수번호를 먼저 확인하세요. 한 도시에 터미널이 여러 곳인 경우가 있어 다른 터미널로 가시는 일이 생깁니다.',
    ],
  },
  {
    heading: '고속버스택배 당일배송도 되나요?',
    paragraphs: [
      '네, 접수한 뒤 탈 수 있는 버스가 남아 있으면 당일배송이 가능합니다. 노선마다 버스 편과 접수 마감이 달라서, 급한 물건일수록 일찍 문의하시는 것이 좋습니다.',
      '도착지까지 가는 버스가 끝났거나 오늘 안에 맞추기 어려우면, 차량 직배송처럼 다른 방법을 함께 안내해 드립니다.',
    ],
  },
  {
    heading: '비용은 어떻게 정해지나요?',
    paragraphs: [
      '버스 운임, 출발지 픽업, 도착지 배송 세 가지로 나누어 보시면 쉽습니다. 터미널까지 직접 가져가고 직접 찾으시면 버스 운임만 듭니다.',
      '물건 크기와 무게, 주소, 접수 시각에 따라 요금이 달라집니다. 출발지와 도착지, 물건 사진을 준비해 1661-0122로 문의해 주세요.',
    ],
  },
  {
    heading: '시간은 얼마나 걸리나요?',
    paragraphs: [
      '버스가 달리는 시간만 보시면 안 됩니다. 픽업, 터미널 접수, 버스 출발까지 기다리는 시간, 도착한 뒤 배송까지 모두 더해야 합니다.',
      '그래서 "얼마나 걸리나요?"보다 "언제까지 꼭 받아야 합니다"라고 알려 주시는 편이 정확합니다. 버스로 맞추기 어려우면 KTX택배나 차량 직배송과 비교해 안내합니다.',
    ],
  },
  {
    heading: '보내기 전에 확인할 물건',
    paragraphs: [
      '깨지기 쉬운 물건, 냉장 식품, 액체, 배터리가 든 물건은 터미널마다 받는 기준이 다르니 접수 전에 꼭 물어보세요. 현금과 귀중품은 보내지 않는 것이 좋습니다.',
      '상자는 빈 공간을 채워 흔들리지 않게 하고, 손잡이나 바퀴처럼 튀어나온 부분은 고정해 주세요.',
    ],
  },
];

const steps = [
  {
    file: '고속버스택배-1-문앞-픽업',
    alt: '기사가 사무실 입구에서 고속버스택배로 보낼 상자를 받는 모습',
    text: '기사가 보내는 곳으로 가서 물건을 받습니다.',
  },
  {
    file: '고속버스택배-2-터미널-접수',
    alt: '기사가 고속버스터미널 접수대에 상자를 접수하는 모습',
    text: '터미널에서 접수해 고속버스에 싣습니다.',
  },
  {
    file: '고속버스택배-3-문앞-배송',
    alt: '기사가 현관 앞에서 받는 분에게 상자를 건네는 모습',
    text: '도착 터미널에서 찾아 받는 분께 전해 드립니다.',
  },
];

const choices = [
  ['직접 접수, 직접 찾기', '터미널이 가깝고 비용을 아끼고 싶을 때'],
  ['픽업만 맡기기', '보내는 분이 자리를 비우기 어려울 때'],
  ['배송만 맡기기', '받는 분이 터미널에 가기 어려울 때'],
  ['문앞에서 문앞까지', '보내는 분과 받는 분 모두 움직이기 어려울 때'],
];

export function ExpressBusGuide() {
  return (
    <section
      className="bg-white px-5 py-14 sm:py-20"
      aria-labelledby="express-bus-guide"
    >
      <div className="mx-auto max-w-[900px]">
        <h2
          id="express-bus-guide"
          className="text-3xl font-black tracking-[-.04em] sm:text-4xl"
        >
          처음 이용하신다면 순서대로 보세요
        </h2>
        <p className="mt-5 leading-8 text-[#475467]">
          고속버스택배는 고속버스 짐칸에 물건을 실어 다른 도시 터미널로 보내는
          방법입니다. 처음 이용하시는 분이 자주 묻는 내용을 순서대로
          정리했습니다.
        </p>
        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {steps.map((step) => (
            <li key={step.file}>
              <img
                src={encodeURI(`/service-banners/${step.file}.jpg`)}
                alt={step.alt}
                width={900}
                height={900}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <p className="mt-3 leading-7 text-[#475467]">{step.text}</p>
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
