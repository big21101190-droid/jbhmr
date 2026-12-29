import type { FaqItem, Region, Service } from '@/lib/domain';
import { services as seedServices } from '@/data/services';
import { getServiceRoutes, serviceRoutePlaceKey } from '@/lib/service-routes';

export type RegionSeoLink = {
  href: string;
  title: string;
  description: string;
  suitableFor: string;
};

export type RegionSeoContent = {
  seoTitle: string;
  h1: string;
  metaDescription: string;
  localSummary: string;
  localNotes: string[];
  directLinks: RegionSeoLink[];
  faq: FaqItem[];
};

type RegionOverride = Pick<
  RegionSeoContent,
  'seoTitle' | 'h1' | 'metaDescription' | 'localSummary' | 'localNotes'
> & {
  routeLinks?: RegionSeoLink[];
};

const serviceLinks: RegionSeoLink[] = [
  {
    href: '/services/quick-motorcycle',
    title: '오토바이 퀵서비스',
    description: '서류·샘플처럼 소형 물품의 긴급 이동 조건을 상담합니다.',
    suitableFor: '출발·도착 주소, 물품 크기, 희망 시간을 알려주세요.',
  },
  {
    href: '/services/damas',
    title: '다마스 배송',
    description: '박스 단위나 부피가 있는 소형 화물의 차량 운송을 상담합니다.',
    suitableFor: '수량, 가로·세로·높이, 무게와 상하차 환경을 확인합니다.',
  },
  {
    href: '/services/one-ton',
    title: '1톤 용달화물',
    description: '오토바이 적재가 어려운 화물의 차량 운송 조건을 안내합니다.',
    suitableFor: '화물 크기·무게, 주차·엘리베이터·계단 여부를 알려주세요.',
  },
  {
    href: '/services/express-bus',
    title: '고속버스택배 연계',
    description: '이용 가능한 터미널 노선과 출도착지 연계 조건을 확인합니다.',
    suitableFor: '도착 지역, 품목, 희망 시간과 터미널 연계 가능 여부를 봅니다.',
  },
];

const routeLinks = {
  pohang: {
    href: '/routes/seoul-pohang-express-bus',
    title: '서울–포항 고속버스택배 안내',
    description: '서울과 포항 사이의 터미널 연계 가능 여부를 확인합니다.',
    suitableFor: '운행편, 접수 시각, 품목과 최종 배송 주소를 함께 확인합니다.',
  },
  gyeongju: {
    href: '/routes/seoul-gyeongju-express-bus',
    title: '서울–경주 고속버스택배 안내',
    description: '서울과 경주 사이의 터미널 연계 운송 조건을 안내합니다.',
    suitableFor: '이용 노선, 접수 시각과 출도착지 픽업·배송 조건을 확인합니다.',
  },
} satisfies Record<string, RegionSeoLink>;

const overrides: Record<string, RegionOverride> = {
  'gyeongbuk-pohang': {
    seoTitle: '포항 1톤 용달화물·고속버스택배 접수 안내',
    h1: '포항 1톤 용달화물 운송 상담',
    metaDescription:
      '포항 출발·도착 1톤 용달화물, 서울 연계 고속버스택배 운송을 상담합니다. 일반 택배 접수처가 아닌 차량·도시 간 운송 서비스이며, 화물 정보와 일정 확인 후 1661-0122로 안내합니다.',
    localSummary:
      '포항에서 차량이 필요한 화물은 1톤 용달화물로, 서울 연계가 필요한 화물은 고속버스택배 연계 조건을 확인해 상담합니다.',
    localNotes: [
      '포항 시내 화물 이동은 크기·무게와 상하차 환경을 기준으로 1톤 용달화물을 검토합니다.',
      '서울 연계는 이용 가능한 고속·시외버스 노선, 접수 시각과 터미널 연계 가능 여부를 확인한 뒤 안내합니다.',
    ],
    routeLinks: [routeLinks.pohang],
  },
  'gyeongbuk-gumi': {
    seoTitle: '구미 1톤 용달화물 운송 안내',
    h1: '구미 1톤 용달화물 운송 상담',
    metaDescription:
      '구미 출발·도착 1톤 용달화물 운송을 상담합니다. 일반 택배 접수처가 아닌 차량 운송 안내 서비스이며, 화물과 상하차 조건을 확인해 1661-0122로 안내합니다.',
    localSummary:
      '구미에서 출발하거나 도착하는 부피 있는 화물은 적재 크기, 수량, 상하차 환경을 확인한 뒤 1톤 용달화물로 상담합니다.',
    localNotes: [
      '박스·가전 등 화물은 수량, 크기·무게와 상하차 환경을 먼저 확인합니다.',
      '다른 도시로 보내는 화물은 출발·도착 주소와 희망 시간을 바탕으로 가능한 연계 방식을 안내합니다.',
    ],
  },
  'gyeongbuk-gyeongsan': {
    seoTitle: '경산 퀵서비스와 대구·전국 연계 화물 운송 안내',
    h1: '경산 퀵서비스·용달화물 운송 상담',
    metaDescription:
      '경산과 대구 인접 권역의 소형 긴급 물품, 다마스·1톤 화물, 도시 간 연계 운송을 상담합니다. 일반 택배 접수처가 아닌 운송 상담 서비스이며 접수 조건을 확인해 1661-0122로 안내합니다.',
    localSummary:
      '경산은 대구 인접 권역의 출발·도착 조건을 함께 살펴, 소형 물품은 퀵서비스로, 부피 있는 화물은 다마스 또는 1톤 차량으로 상담합니다.',
    localNotes: [
      '경산과 대구 사이 이동은 정확한 주소와 물품 크기를 기준으로 운송 방식을 검토합니다.',
      '전국 연계가 필요한 경우에는 품목, 희망 시간과 이용 가능한 노선을 확인한 뒤 안내합니다.',
    ],
  },
  'gyeongbuk-gyeongju': {
    seoTitle: '경주 1톤 용달화물·도시 간 운송 접수',
    h1: '경주 1톤 용달화물과 도시 간 화물 운송 상담',
    metaDescription:
      '경주 출발·도착 1톤 용달화물, 서울 연계 운송을 상담합니다. 일반 택배 접수처가 아닌 차량·도시 간 운송 서비스이며 1661-0122에서 조건을 확인합니다.',
    localSummary:
      '경주에서 차량 적재가 필요한 화물, 서울 연계 운송은 출발·도착 조건과 희망 시간을 확인한 뒤 상담합니다.',
    localNotes: [
      '부피 화물은 크기·무게와 상하차 환경을 먼저 확인합니다.',
      '서울 연계는 이용 가능한 노선과 접수 시각을 확인한 뒤 고속버스택배 연계 여부를 안내합니다.',
    ],
    routeLinks: [routeLinks.gyeongju],
  },
  'gyeongbuk-andong': {
    seoTitle: '안동 1톤 용달화물 상담 안내',
    h1: '안동 1톤 용달화물 운송 상담',
    metaDescription:
      '안동 출발·도착 1톤 용달화물을 상담합니다. 일반 택배 접수처가 아닌 차량 운송 안내 서비스이며, 화물 크기와 일정 확인 후 1661-0122로 안내합니다.',
    localSummary:
      '안동에서 출발하거나 도착하는 화물은 차량 적재가 필요한 조건을 확인해 1톤 용달화물로 상담합니다.',
    localNotes: [
      '박스·부피 화물은 수량, 크기, 무게와 상하차 환경을 기준으로 차량 운송을 검토합니다.',
      '다른 도시로 보내는 화물은 출발·도착 주소와 희망 시간을 확인합니다.',
    ],
  },
  'gyeongbuk-hayang': {
    seoTitle: '하양 퀵서비스·용달화물과 경산·대구 연계 운송 안내',
    h1: '하양 퀵서비스·차량 화물 운송 상담',
    metaDescription:
      '하양과 경산·대구 인접 권역의 소형 긴급 물품, 다마스·1톤 화물 운송을 상담합니다. 일반 택배 접수처가 아닌 퀵·차량 운송 안내 서비스이며 1661-0122에서 접수 조건을 확인합니다.',
    localSummary:
      '하양에서 경산·대구 인접 권역으로 이동하는 물품은 주소와 물품 크기, 희망 시간을 바탕으로 퀵서비스 또는 차량 운송을 상담합니다.',
    localNotes: [
      '인접 지역 이동도 출발·도착 주소와 상하차 환경에 따라 필요한 차량이 달라질 수 있습니다.',
      '도시 간 연계가 필요한 경우에는 품목과 희망 일정을 먼저 확인해 가능한 방식을 안내합니다.',
    ],
  },
  'gyeongbuk-jillyang': {
    seoTitle: '진량 퀵서비스·다마스·1톤 화물 운송 상담 안내',
    h1: '진량 소형 물품·용달화물 운송 상담',
    metaDescription:
      '진량과 경산·대구 인접 권역의 퀵서비스, 다마스, 1톤 용달화물을 상담합니다. 일반 택배 접수처가 아닌 긴급·차량 운송 안내 서비스이며, 물품과 일정 확인 후 1661-0122로 안내합니다.',
    localSummary:
      '진량에서 출발하거나 도착하는 물품은 소형 긴급 이동과 차량 화물을 구분해, 물품 크기·수량·상하차 조건에 맞춰 운송 방식을 상담합니다.',
    localNotes: [
      '소형 물품은 퀵서비스 적합 여부를, 박스나 부피 화물은 다마스·1톤 차량 적재 조건을 확인합니다.',
      '경산·대구 인접 권역 연계는 출발·도착 주소와 희망 시간을 기준으로 안내합니다.',
    ],
  },
  'daegu-dong': {
    seoTitle: '대구 동구 퀵서비스·용달화물·도시 간 운송 안내',
    h1: '대구 동구 퀵서비스·승용·다마스·1톤 화물 상담',
    metaDescription:
      '대구 동구 출발·도착 소형 긴급 물품, 다마스·1톤 화물, 도시 간 연계 운송을 상담합니다. 일반 택배 접수처가 아닌 퀵·차량 운송 안내 서비스이며 053-955-2005에서 조건을 확인합니다.',
    localSummary:
      '대구 동구에서 출발하거나 도착하는 소형 물품과 차량 화물은 주소, 적재 크기, 희망 시간을 확인한 뒤 알맞은 운송 방식을 상담합니다.',
    localNotes: [
      '대구 인접 권역 이동은 물품 크기와 상하차 환경을 기준으로 퀵서비스 또는 차량 운송을 검토합니다.',
      '다른 도시로 보내는 화물은 이용 노선과 접수 조건 확인이 필요합니다.',
    ],
  },
  'daegu-dalseong': {
    seoTitle: '대구 달성군 퀵서비스·다마스·1톤 용달화물 안내',
    h1: '대구 달성군 퀵서비스·승용·다마스·1톤 화물 상담',
    metaDescription:
      '대구 달성군과 인접 권역의 소형 긴급 물품, 다마스·1톤 용달화물을 상담합니다. 일반 택배 접수처가 아닌 퀵·차량 운송 안내 서비스이며 053-955-2005에서 접수 조건을 확인합니다.',
    localSummary:
      '대구 달성군에서 출발하거나 도착하는 물품은 소형 긴급 이동과 차량 적재 화물을 구분해 운송 조건을 상담합니다.',
    localNotes: [
      '화물의 수량·크기·무게와 상하차 환경을 확인하면 차량 선택을 더 정확하게 안내할 수 있습니다.',
      '인접 지역 또는 도시 간 이동은 주소와 희망 시간을 기준으로 가능한 방식을 확인합니다.',
    ],
  },
};

type FocusProfile = {
  seoFocus: string;
  heading: string;
  localContext: string;
  localNote: string;
};

const focusProfiles: Record<string, FocusProfile> = {
  seoul: {
    seoFocus: '서울 퀵서비스·용달화물·도시 간 운송',
    heading: '퀵서비스와 도시 간 화물 운송 상담',
    localContext:
      '서울 전역의 출발·도착 조건과 전국 주요 도시 연계를 함께 확인해',
    localNote:
      '서울 안팎 이동은 출발지·도착지의 정확한 주소와 희망 시간을 기준으로 운송 방식을 검토합니다.',
  },
  gyeonggi: {
    seoFocus: '경기도 퀵서비스·용달화물·도시 간 운송',
    heading: '경기도 소형 물품·차량 화물 운송 상담',
    localContext:
      '판교테크노밸리·삼성전자 등 산업단지가 밀집한 경기도에서 출발하거나 도착하는 소형 물품과 차량 화물의',
    localNote:
      '경기도는 시·군 면적이 넓어 정확한 출발·도착 주소와 상하차 환경을 먼저 확인한 뒤 운송 방식을 안내합니다.',
  },
  daegu: {
    seoFocus: '대구 퀵서비스·용달화물 운송 상담',
    heading: '대구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext:
      '서문시장과 섬유패션산업이 있는 대구에서 출발하거나 도착하는 소형 물품과 차량 화물의',
    localNote:
      '대구 시내 상하차 환경, 주차 가능 여부와 물품 적재 크기를 함께 확인합니다.',
  },
  'seoul-gangnam': {
    seoFocus: '강남구 퀵서비스·다마스·1톤 용달',
    heading: '강남구 소형 긴급 물품·차량 화물 상담',
    localContext: '강남구에서 출발하거나 도착하는 소형 물품과 차량 화물의',
    localNote:
      '강남구의 상하차 환경, 주차 가능 여부와 물품 적재 크기를 함께 확인합니다.',
  },
  'seoul-seocho': {
    seoFocus: '서초구 퀵서비스·용달화물·도시 간 운송',
    heading: '서초구 퀵서비스와 차량 화물 상담',
    localContext: '서초구의 긴급 소형 물품과 부피 화물의',
    localNote:
      '서초구 안팎 이동은 건물 출입·주차 조건과 희망 상차 시간을 기준으로 상담합니다.',
  },
  'seoul-songpa': {
    seoFocus: '송파구 퀵서비스·다마스·1톤 화물',
    heading: '송파구 소형 물품·용달화물 운송 상담',
    localContext: '송파구 출발·도착 물품의 적재 조건과 일정에 맞는',
    localNote:
      '송파구에서 차량이 필요한 화물은 수량, 크기·무게와 상하차 위치를 확인합니다.',
  },
  'seoul-yeongdeungpo': {
    seoFocus: '영등포구 퀵서비스·용달화물 운송',
    heading: '영등포구 긴급 물품·차량 화물 상담',
    localContext: '영등포구의 소형 긴급 물품과 박스 화물에 필요한',
    localNote:
      '영등포구 출발·도착 화물은 물품 종류와 희망 시간에 따라 퀵 또는 차량 운송을 검토합니다.',
  },
  'seoul-mapo': {
    seoFocus: '마포구 퀵서비스·다마스·1톤 용달',
    heading: '마포구 퀵서비스·차량 화물 운송 상담',
    localContext: '마포구에서 빠르게 옮겨야 하는 물품과 차량 적재 화물의',
    localNote:
      '마포구의 출발·도착 주소와 엘리베이터·계단 여부를 알려주시면 차량 조건을 확인합니다.',
  },
  'seoul-jongno': {
    seoFocus: '종로구 퀵서비스·용달화물·도시 간 운송',
    heading: '종로구 소형 긴급 물품·화물 운송 상담',
    localContext: '종로구 안팎의 소형 물품과 부피 화물 운송에 필요한',
    localNote:
      '종로구 이동은 정확한 건물명·출입 위치와 상하차 조건을 함께 확인합니다.',
  },
  'seoul-yongsan': {
    seoFocus: '용산구 퀵서비스·다마스·1톤 화물',
    heading: '용산구 퀵서비스와 차량 화물 상담',
    localContext: '용산구 출발·도착 화물의 크기와 이동 일정에 맞는',
    localNote:
      '용산구에서 다른 지역으로 연결하는 화물은 도착지와 희망 시간을 먼저 확인합니다.',
  },
  'seoul-seongdong': {
    seoFocus: '성동구 퀵서비스·용달화물 운송',
    heading: '성동구 소형 물품·차량 화물 상담',
    localContext: '성동구의 긴급 소형 물품과 차량 적재 화물에 적합한',
    localNote:
      '성동구의 물품 수량과 적재 크기, 상하차 환경을 기준으로 운송 방식을 안내합니다.',
  },
  'gyeonggi-gapyeong': {
    seoFocus: '가평 퀵서비스·용달화물 운송',
    heading: '가평 소형 물품·차량 화물 상담',
    localContext: '가평 출발·도착 화물의 일정과 적재 조건에 맞는',
    localNote:
      '가평과 다른 지역 사이 운송은 출발·도착 주소와 희망 시간을 확인한 뒤 안내합니다.',
  },
  'gyeonggi-goyang': {
    seoFocus: '고양 퀵서비스·다마스·1톤 용달',
    heading: '고양 퀵서비스와 차량 화물 상담',
    localContext: '고양시의 소형 긴급 물품과 부피 화물에 필요한',
    localNote:
      '고양시 안팎 이동은 물품 크기·무게와 건물 상하차 조건을 기준으로 검토합니다.',
  },
  'gyeonggi-hanam': {
    seoFocus: '하남 퀵서비스·용달화물 운송',
    heading: '하남 소형 물품·차량 화물 상담',
    localContext: '하남 출발·도착 물품의 크기와 희망 시간에 맞는',
    localNote:
      '하남의 차량 화물은 주차·엘리베이터·계단 여부와 적재 조건을 확인합니다.',
  },
  'gyeonggi-hwaseong': {
    seoFocus: '화성 퀵서비스·다마스·1톤 화물',
    heading: '화성 퀵서비스·용달화물 상담',
    localContext: '화성 지역의 긴급 소형 물품과 차량 화물에 적합한',
    localNote:
      '화성 출발·도착 운송은 정확한 주소, 물품 수량과 상하차 환경 확인이 필요합니다.',
  },
  'gyeonggi-icheon': {
    seoFocus: '이천 퀵서비스·용달화물 운송',
    heading: '이천 소형 물품·차량 화물 상담',
    localContext: '이천 출발·도착 화물의 물품 조건과 일정에 따른',
    localNote:
      '이천에서 다른 도시로 보내는 화물은 품목과 희망 시간에 따라 가능한 연계를 확인합니다.',
  },
  'gyeonggi-namyangju': {
    seoFocus: '남양주 퀵서비스·다마스·1톤 용달',
    heading: '남양주 퀵서비스·차량 화물 상담',
    localContext: '남양주 안팎의 소형 물품과 부피 화물 운송에 필요한',
    localNote:
      '남양주 운송은 출발·도착 주소와 물품 적재 크기를 기준으로 상담합니다.',
  },
  'gyeonggi-osan': {
    seoFocus: '오산 퀵서비스·용달화물 운송',
    heading: '오산 긴급 물품·차량 화물 상담',
    localContext: '오산 출발·도착 물품의 긴급도와 적재 조건에 맞는',
    localNote:
      '오산의 소형 물품은 퀵서비스 적합 여부를, 부피 화물은 차량 조건을 확인합니다.',
  },
  'gyeonggi-paju': {
    seoFocus: '파주 퀵서비스·다마스·1톤 화물',
    heading: '파주 퀵서비스와 차량 화물 상담',
    localContext: '파주에서 출발하거나 도착하는 물품의 조건을 확인해',
    localNote:
      '파주와 수도권·다른 도시 간 이동은 도착지와 희망 시간을 기준으로 안내합니다.',
  },
  'gyeonggi-pocheon': {
    seoFocus: '포천 퀵서비스·용달화물 운송',
    heading: '포천 소형 물품·차량 화물 상담',
    localContext: '포천 출발·도착 화물의 물품 종류와 상하차 환경에 맞는',
    localNote: '포천 화물은 수량, 크기·무게, 차량 진입 조건을 함께 알려주세요.',
  },
  'gyeonggi-pyeongtaek': {
    seoFocus: '평택 퀵서비스·다마스·1톤 용달',
    heading: '평택 퀵서비스·차량 화물 상담',
    localContext: '평택의 소형 긴급 물품과 차량 적재 화물에 필요한',
    localNote:
      '평택 출발·도착 운송은 화물 크기와 희망 상차·도착 시간을 기준으로 검토합니다.',
  },
  'gyeonggi-seongnam': {
    seoFocus: '성남 퀵서비스·용달화물·도시 간 운송',
    heading: '성남 소형 물품·차량 화물 상담',
    localContext: '성남 지역의 빠른 소형 물품 이동과 차량 화물에 맞는',
    localNote:
      '성남의 건물 상하차 환경과 물품 적재 조건을 확인하면 운송 방식을 안내할 수 있습니다.',
  },
  'gyeonggi-suwon': {
    seoFocus: '수원 퀵서비스·다마스·1톤 화물',
    heading: '수원 퀵서비스와 차량 화물 상담',
    localContext: '수원 출발·도착 물품의 크기와 이동 일정에 따른',
    localNote:
      '수원 안팎 운송은 정확한 출발·도착 주소와 물품 수량을 먼저 확인합니다.',
  },
  'gyeonggi-uijeongbu': {
    seoFocus: '의정부 퀵서비스·용달화물 운송',
    heading: '의정부 소형 물품·차량 화물 상담',
    localContext: '의정부의 소형 긴급 물품과 부피 화물에 필요한',
    localNote:
      '의정부에서 다른 지역으로 보내는 화물은 도착지와 희망 시간을 확인해 상담합니다.',
  },
  'gyeonggi-uiwang': {
    seoFocus: '의왕 퀵서비스·다마스·1톤 용달',
    heading: '의왕 퀵서비스·차량 화물 상담',
    localContext: '의왕 출발·도착 화물의 수량과 적재 조건에 맞는',
    localNote:
      '의왕 차량 화물은 주차·엘리베이터·계단 등 상하차 환경을 함께 확인합니다.',
  },
  'gyeonggi-yeoju': {
    seoFocus: '여주 퀵서비스·용달화물 운송',
    heading: '여주 소형 물품·차량 화물 상담',
    localContext: '여주에서 출발하거나 도착하는 소형 물품과 차량 화물의',
    localNote:
      '여주와 다른 도시 간 이동은 품목, 정확한 주소와 희망 시간을 기준으로 안내합니다.',
  },
  'gyeonggi-yeoncheon': {
    seoFocus: '연천 퀵서비스·용달화물 운송',
    heading: '연천 소형 물품·차량 화물 상담',
    localContext: '연천 출발·도착 화물의 이동 일정과 적재 조건에 맞는',
    localNote:
      '연천 화물은 출발·도착 주소, 물품 크기와 상하차 환경을 먼저 확인합니다.',
  },
  'gyeonggi-yongin': {
    seoFocus: '용인 퀵서비스·다마스·1톤 용달',
    heading: '용인 퀵서비스·차량 화물 상담',
    localContext: '용인 지역의 긴급 소형 물품과 차량 적재 화물에 적합한',
    localNote:
      '용인 안팎 운송은 물품 수량·크기·무게와 희망 시간을 함께 알려주세요.',
  },
  'gyeonggi-dongtan': {
    seoFocus: '동탄 퀵서비스·용달화물 운송',
    heading: '동탄 소형 물품·차량 화물 상담',
    localContext: '동탄 출발·도착 물품의 크기와 상하차 조건에 따른',
    localNote:
      '동탄 지역 이동은 정확한 주소와 차량 진입·주차 가능 여부를 기준으로 검토합니다.',
  },
  'daegu-buk': {
    seoFocus: '대구 북구 퀵서비스·용달화물 운송',
    heading: '대구 북구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 북구의 긴급 소형 물품과 차량 화물에 필요한',
    localNote:
      '대구 북구 안팎 이동은 물품 크기와 희망 시간을 기준으로 퀵 또는 차량 운송을 상담합니다.',
  },
  'daegu-dalseo': {
    seoFocus: '대구 달서구 퀵서비스·다마스·1톤 화물',
    heading: '대구 달서구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 달서구 출발·도착 물품의 적재 조건에 맞는',
    localNote:
      '대구 달서구 차량 화물은 수량, 크기·무게와 상하차 환경을 확인합니다.',
  },
  'daegu-dasa': {
    seoFocus: '대구 다사 퀵서비스·용달화물 운송',
    heading: '대구 다사 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 다사와 인접 권역의 소형 물품·차량 화물에 적합한',
    localNote:
      '대구 다사 이동은 출발·도착 주소와 희망 시간에 따라 운송 방식을 안내합니다.',
  },
  'daegu-jung': {
    seoFocus: '대구 중구 퀵서비스·용달화물 운송',
    heading: '대구 중구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 중구의 소형 긴급 물품과 부피 화물에 필요한',
    localNote:
      '대구 중구 운송은 건물 출입 위치, 주차와 상하차 조건을 함께 확인합니다.',
  },
  'daegu-nam': {
    seoFocus: '대구 남구 퀵서비스·다마스·1톤 화물',
    heading: '대구 남구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 남구 출발·도착 화물의 크기와 일정에 맞는',
    localNote:
      '대구 남구의 소형 물품과 차량 화물은 적재 조건을 구분해 상담합니다.',
  },
  'daegu-seo': {
    seoFocus: '대구 서구 퀵서비스·용달화물 운송',
    heading: '대구 서구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 서구의 빠른 소형 물품 이동과 차량 화물에 맞는',
    localNote:
      '대구 서구 출발·도착 운송은 물품 수량과 상하차 환경을 기준으로 검토합니다.',
  },
  'daegu-seongseo': {
    seoFocus: '대구 성서 퀵서비스·다마스·1톤 용달',
    heading: '대구 성서 퀵서비스·차량 화물 상담',
    localContext: '대구 성서와 인접 권역의 소형 물품·부피 화물에 적합한',
    localNote:
      '대구 성서 이동은 정확한 주소와 화물 적재 크기를 확인해 안내합니다.',
  },
  'daegu-suseong': {
    seoFocus: '대구 수성구 퀵서비스·용달화물 운송',
    heading: '대구 수성구 퀵서비스·승용·다마스·1톤 화물 상담',
    localContext: '대구 수성구 출발·도착 물품의 긴급도와 적재 조건에 따른',
    localNote:
      '대구 수성구에서 다른 도시로 보내는 화물은 품목과 희망 시간을 확인합니다.',
  },
  'busan-busanjin': {
    seoFocus: '부산진구 1톤 용달화물 운송',
    heading: '부산진구 1톤 용달화물 상담',
    localContext: '부산진구 출발·도착',
    localNote:
      '부산진구 이동은 출발·도착 주소, 화물 크기와 상하차 조건을 기준으로 상담합니다.',
  },
  'busan-dong': {
    seoFocus: '부산 동구 1톤 용달화물 운송',
    heading: '부산 동구 1톤 용달화물 상담',
    localContext: '부산 동구 출발·도착 화물의 수량과 적재 조건에 맞는',
    localNote:
      '부산 동구에서 다른 지역으로 보내는 화물은 도착지와 희망 시간을 확인합니다.',
  },
  'busan-dongnae': {
    seoFocus: '부산 동래구 1톤 용달화물 운송',
    heading: '부산 동래구 1톤 용달화물 상담',
    localContext: '부산 동래구의 부피 화물에 적합한',
    localNote:
      '부산 동래구 운송은 화물 크기·무게와 상하차 환경을 함께 확인합니다.',
  },
  'busan-geumjeong': {
    seoFocus: '부산 금정구 1톤 용달화물 운송',
    heading: '부산 금정구 1톤 용달화물 상담',
    localContext: '부산 금정구 출발·도착 화물의 일정과 적재 조건에 따른',
    localNote:
      '부산 금정구의 차량 화물은 주차·엘리베이터·계단 여부를 확인합니다.',
  },
  'busan-haeundae': {
    seoFocus: '부산 해운대구 1톤 용달화물 운송',
    heading: '부산 해운대구 1톤 용달화물 상담',
    localContext: '부산 해운대구 출발·도착 화물에 필요한',
    localNote:
      '부산 해운대구 이동은 정확한 출발·도착 주소와 희망 시간을 기준으로 안내합니다.',
  },
  'busan-jung': {
    seoFocus: '부산 중구 1톤 용달화물 상담',
    heading: '부산 중구 1톤 용달화물 상담',
    localContext: '부산 중구 출발·도착 화물의 크기와 상하차 조건에 맞는',
    localNote: '부산 중구의 부피 화물은 차량 적재 조건을 먼저 확인합니다.',
  },
  'busan-saha': {
    seoFocus: '부산 사하구 1톤 용달화물 운송',
    heading: '부산 사하구 1톤 용달화물 상담',
    localContext: '부산 사하구의 부피 화물에 적합한',
    localNote:
      '부산 사하구 화물은 수량, 크기·무게와 차량 진입 조건을 확인합니다.',
  },
  'busan-seo': {
    seoFocus: '부산 서구 1톤 용달화물 운송',
    heading: '부산 서구 1톤 용달화물 상담',
    localContext: '부산 서구 출발·도착 화물의 긴급도와 적재 조건에 따른',
    localNote:
      '부산 서구에서 도시 간 연계가 필요한 화물은 품목과 희망 일정을 확인합니다.',
  },
};

export const priorityRegionSeoIds = new Set([
  ...Object.keys(overrides),
  ...Object.keys(focusProfiles),
]);

// Motorcycle quick-courier and damas pickup are only actually staffed in
// Seoul/Gyeonggi/Daegu. Everywhere else, only one-ton truck freight (which is
// nationwide by design) is real — don't claim local pickup we don't run.
const CORE_SERVICE_TOP_LEVEL_IDS = new Set(['seoul', 'gyeonggi', 'daegu']);

// Gyeongsan/Hayang/Jillyang sit directly against the Daegu metro border and
// are actually covered by the Daegu riders, even though they're
// administratively Gyeongbuk — treat them as core too.
const CORE_SERVICE_EXTRA_REGION_IDS = new Set([
  'gyeongbuk-gyeongsan',
  'gyeongbuk-hayang',
  'gyeongbuk-jillyang',
]);

export function isCoreServiceRegion(region: Region): boolean {
  return (
    CORE_SERVICE_TOP_LEVEL_IDS.has(region.id) ||
    (region.parentId !== null && CORE_SERVICE_TOP_LEVEL_IDS.has(region.parentId)) ||
    CORE_SERVICE_EXTRA_REGION_IDS.has(region.id)
  );
}

// Regions whose copy also names the 승용/다마스 vehicle options. Rolled out
// a few regions at a time to avoid changing many pages at once.
const VEHICLE_COPY_REGION_IDS = new Set([
  'daegu',
  'daegu-dong',
  'daegu-dalseong',
  'daegu-buk',
  'daegu-dalseo',
  'daegu-dasa',
  'daegu-jung',
  'daegu-nam',
  'daegu-seo',
  'daegu-suseong',
]);

function focusedContent(region: Region, profile: FocusProfile): RegionOverride {
  const core = isCoreServiceRegion(region);
  const vehicles = VEHICLE_COPY_REGION_IDS.has(region.id);
  return {
    seoTitle: profile.seoFocus,
    h1: profile.heading,
    metaDescription: core
      ? `${region.name} 출발·도착 ${vehicles ? '오토바이 퀵서비스, 승용 퀵, 다마스, 1톤 용달화물' : '퀵서비스, 다마스, 1톤 용달화물'}을 상담합니다. 일반 택배 접수처가 아닌 긴급·차량·도시 간 운송 안내 서비스이며, 물품과 일정 확인 후 상담 전화로 안내합니다.`
      : `${region.name} 출발·도착 1톤 용달화물(전국 화물운송)을 상담합니다. 일반 택배 접수처가 아닌 차량 운송 안내 서비스이며, 화물 정보와 일정 확인 후 상담 전화로 안내합니다.`,
    localSummary: core
      ? vehicles
        ? `${profile.localContext} 오토바이 퀵서비스, 승용 퀵, 다마스, 1톤 차량 중 물품 크기와 일정에 맞는 방식을 상담합니다.`
        : `${profile.localContext} 퀵서비스, 다마스 또는 1톤 차량 중 적합한 방식을 상담합니다.`
      : `${profile.localContext} 1톤 용달화물(차량 운송)을 상담합니다.`,
    localNotes: core
      ? [
          vehicles
            ? `${profile.localNote} 서류·소형 박스는 오토바이, 조금 큰 물품은 승용, 박스 여러 개는 다마스, 부피 큰 화물은 1톤 차량으로 상담합니다.`
            : profile.localNote,
          '도시 간 연계는 출발·도착 주소, 품목, 희망 시간과 이용 가능한 노선을 확인한 뒤 안내합니다.',
        ]
      : [
          '박스·가전·집기 등 부피 있는 화물은 수량, 크기·무게와 상하차 환경(주차·엘리베이터·계단)을 확인합니다.',
          '서울·경기·대구 외 지역은 1톤 용달화물로만 접수 가능하며, 오토바이 퀵서비스·다마스는 운영하지 않습니다.',
        ],
  };
}
// Real, well-known geography/industry facts for each non-core region,
// used instead of the pure name-substitution description so these pages
// don't read as the same template with the city name swapped.
const cityFacts: Record<string, string> = {
  incheon: '인천국제공항과 인천항, 송도국제도시가 있는 인천에서',
  daejeon: 'KTX 분기역인 대전역과 대덕연구개발특구가 있는 대전에서',
  busan: '국내 최대 항만인 부산항과 김해공항이 있는 부산에서',
  gwangju: '첨단과학산업단지와 자동차 공장이 있는 광주에서',
  ulsan: '현대자동차·현대중공업 등 대규모 산업단지와 울산항이 있는 울산에서',
  sejong: '정부세종청사가 있는 행정중심복합도시 세종에서',
  chungbuk: '청주국제공항과 오송역(KTX 분기)이 있는 충청북도에서',
  chungnam: '천안아산역(KTX)과 서산·당진 산업단지가 있는 충청남도에서',
  jeonbuk: '전주 한옥마을과 군산항이 있는 전북특별자치도에서',
  jeonnam: '여수·광양 산업단지와 목포항이 있는 전라남도에서',
  gyeongbuk: '포항제철과 구미국가산업단지가 있는 경상북도에서',
  gyeongnam: '창원국가산업단지와 거제 조선소가 있는 경상남도에서',
  jeju: '제주국제공항이 있는 제주특별자치도에서',
  'incheon-michuhol': '인하대학교가 있는 인천 미추홀구에서',
  'incheon-yeonsu': '송도국제도시가 있는 인천 연수구에서',
  'incheon-namdong': '남동국가산업단지와 인천시청이 있는 인천 남동구에서',
  'incheon-bupyeong': '부평공업단지와 부평역 상권이 있는 인천 부평구에서',
  'incheon-gyeyang': '계양테크노밸리가 있는 인천 계양구에서',
  'incheon-seo': '청라국제도시와 인천항 배후단지가 있는 인천 서구에서',
  'daejeon-dong': 'KTX가 정차하는 대전역과 원도심이 있는 대전 동구에서',
  'daejeon-jung': '대전시청 인근 구 도심인 대전 중구에서',
  'daejeon-seo': '둔산동 업무지구가 있는 대전 서구에서',
  'daejeon-yuseong': '대덕연구개발특구와 카이스트가 있는 대전 유성구에서',
  'daejeon-daedeok': '대덕산업단지와 신탄진이 있는 대전 대덕구에서',
  'gwangju-dong': '조선대학교와 광주 원도심이 있는 광주 동구에서',
  'gwangju-seo': '광주시청과 상무지구가 있는 광주 서구에서',
  'gwangju-nam': '백운광장 주변 주거지역인 광주 남구에서',
  'gwangju-buk': '첨단과학산업단지와 전남대학교가 있는 광주 북구에서',
  'gwangju-gwangsan': '광주송정역(KTX)과 하남산업단지, 자동차 공장이 있는 광주 광산구에서',
  'ulsan-jung': '울산시청이 있는 원도심인 울산 중구에서',
  'ulsan-nam': '울산대학교와 삼산동 상업지구가 있는 울산 남구에서',
  'ulsan-dong': '현대중공업 조선산업 단지가 있는 울산 동구에서',
  'ulsan-buk': '현대자동차 울산공장이 있는 울산 북구에서',
  'ulsan-ulju': '온산국가산업단지와 공업지구 인접 읍·면이 있는 울산 울주군에서',
  'sejong-sejong-city': '정부세종청사가 있는 세종에서',
  'chungbuk-cheongju': '청주국제공항과 오송역 인근 바이오산업단지가 있는 청주에서',
  'chungbuk-chungju': '충주호와 기업도시가 있는 충주에서',
  'chungbuk-jecheon': '제천역과 의료기기산업단지가 있는 제천에서',
  'chungbuk-eumseong': '맹동산업단지가 있는 음성에서',
  'chungbuk-jincheon': '충북혁신도시와 산업단지가 있는 진천에서',
  'chungnam-cheonan': 'KTX가 정차하는 천안아산역과 삼성디스플레이가 있는 천안에서',
  'chungnam-asan': '현대자동차 아산공장과 아산테크노밸리가 있는 아산에서',
  'chungnam-seosan': '대산산업단지(석유화학)가 있는 서산에서',
  'chungnam-dangjin': '현대제철 당진제철소가 있는 당진에서',
  'chungnam-gongju': '백제 고도의 역사문화도시인 공주에서',
  'jeonbuk-jeonju': '전주 한옥마을과 전북특별자치도청이 있는 전주에서',
  'jeonbuk-iksan': 'KTX가 분기하는 익산역과 국가식품클러스터가 있는 익산에서',
  'jeonbuk-gunsan': '군산항과 새만금산업단지가 있는 군산에서',
  'jeonbuk-jeongeup': '농업이 중심인 정읍에서',
  'jeonbuk-gimje': '김제평야로 알려진 농업 중심 지역 김제에서',
  'jeonnam-mokpo': '목포항과 유달산이 있는 목포에서',
  'jeonnam-yeosu': '여수국가산업단지(석유화학)가 있는 여수에서',
  'jeonnam-suncheon': '순천만습지로 알려진 생태관광도시 순천에서',
  'jeonnam-naju': '한국전력공사 본사가 있는 나주혁신도시 나주에서',
  'jeonnam-gwangyang': '광양제철소와 광양항이 있는 광양에서',
  'gyeongnam-changwon': '창원국가산업단지와 경남도청이 있는 창원에서',
  'gyeongnam-gimhae': '김해국제공항과 가야문화 유적이 있는 김해에서',
  'gyeongnam-yangsan': '부산과 접한 산업도시 양산에서',
  'gyeongnam-jinju': '진주성이 있는 경남 서부 중심도시 진주에서',
  'gyeongnam-geoje': '삼성중공업·대우조선해양 조선소가 있는 거제에서',
  'jeju-jeju-city': '제주국제공항이 있는 제주시에서',
  'jeju-seogwipo': '중문관광단지와 올레길이 있는 서귀포시에서',
};

function defaultContent(region: Region): RegionOverride {
  const localName = region.name;
  if (!isCoreServiceRegion(region)) {
    const opener = cityFacts[region.id] || `${region.description}`;
    return {
      seoTitle: `${localName} 1톤 용달화물·전국 화물운송 상담 안내`,
      h1: `${localName} 1톤 용달화물 운송 상담`,
      metaDescription: `${localName} 출발·도착 1톤 용달화물(전국 화물운송)을 상담합니다. 일반 택배 접수처가 아닌 차량 운송 안내 서비스이며, 화물 정보와 일정 확인 후 상담 전화로 안내합니다.`,
      localSummary: `${opener} 차량 적재가 필요한 화물은 수량, 크기·무게와 상하차 환경을 확인해 1톤 용달화물 운송을 상담합니다.`,
      localNotes: [
        '박스·가전·집기 등 부피 있는 화물은 수량, 크기·무게와 상하차 환경(주차·엘리베이터·계단)을 확인합니다.',
        '서울·경기·대구 외 지역은 1톤 용달화물로만 접수 가능하며, 오토바이 퀵서비스·다마스는 운영하지 않습니다.',
      ],
    };
  }
  return {
    seoTitle: `${localName} 퀵서비스·용달화물 운송 상담 안내`,
    h1: `${localName} 소형 물품·차량 화물 운송 상담`,
    metaDescription: `${localName} 출발·도착 퀵서비스, 다마스, 1톤 용달화물을 상담합니다. 일반 택배 접수처가 아닌 긴급·차량 운송 안내 서비스이며, 물품과 일정 확인 후 상담 전화로 안내합니다.`,
    localSummary: `${region.description} 소형 긴급 물품인지, 차량 적재가 필요한 화물인지에 따라 출발·도착 주소와 물품 조건을 확인해 운송 방식을 안내합니다.`,
    localNotes: [
      '서류·샘플 등 소형 물품은 출발·도착 주소, 물품 크기와 희망 시간을 확인합니다.',
      '박스나 부피 화물은 수량, 크기·무게, 주차·엘리베이터·계단 등 상하차 환경을 함께 확인합니다.',
    ],
  };
}

function faqFor(region: Region): FaqItem[] {
  const name = region.name;
  return [
    {
      question: `${name}에서 긴급 운송을 접수할 때 무엇을 알려줘야 하나요?`,
      answer: `정확한 출발지와 도착지, 물품 종류·수량·크기·무게, 희망 상차 또는 도착 시간, 상하차 환경을 알려주세요. 확인한 조건을 바탕으로 가능한 운송 방식을 안내합니다.`,
    },
    {
      question: `${name}에서 일반 택배가 아닌 운송 상담이 필요한 경우는 언제인가요?`,
      answer:
        '제이복합물류는 편의점 택배나 일반 택배 계약 접수처가 아닙니다. 빠른 이동이 필요한 소형 물품, 차량 적재가 필요한 화물, 도시 간 연계 운송처럼 물품과 일정 조건 확인이 필요한 경우를 상담합니다.',
    },
    {
      question: `${name}에서 다른 도시로 보내는 화물도 상담할 수 있나요?`,
      answer:
        '출발·도착 주소, 품목, 희망 시간과 이용 가능한 노선을 확인한 뒤 가능한 연계 방식을 안내합니다. 운행편과 접수 시각에 따라 가능 여부가 달라질 수 있습니다.',
    },
  ];
}

export function getRegionSeoContent(
  region: Region,
  catalog: Service[] = seedServices,
): RegionSeoContent {
  const content =
    overrides[region.id] ||
    (focusProfiles[region.id]
      ? focusedContent(region, focusProfiles[region.id])
      : defaultContent(region));
  return {
    ...content,
    h1: region.id === 'seoul' ? `서울 ${content.h1}` : content.h1,
    directLinks: getRegionalCatalogLinks(region, catalog),
    faq: faqFor(region),
  };
}

export function getRegionalCatalogLinks(
  region: Region,
  catalog: Service[],
): RegionSeoLink[] {
  const active = catalog.filter(
    (service) => service.active && !service.archived,
  );
  // Quick-motorcycle and damas pickup only actually run in Seoul/Gyeonggi/
  // Daegu; elsewhere only the nationwide one-ton truck is real, so don't
  // card up every service on every region page.
  const offeredLocally = isCoreServiceRegion(region)
    ? active
    : active.filter((service) => service.id === 'one-ton');
  const cards = offeredLocally.map((service) => {
    const guide = serviceLinks.find(
      (link) => link.href === `/services/${service.id}`,
    );
    return {
      href: `/services/${service.slug}`,
      title: service.name,
      description: guide?.description || service.shortDescription,
      suitableFor:
        guide?.suitableFor ||
        '품목·포장 상태와 출발·도착 주소, 희망 일정을 알려주시면 취급 가능 조건을 안내합니다.',
    };
  });
  // Match complete place names, never a substring (e.g. 서구 vs 서귀포).
  // A child shares its metropolitan city; a province does not claim city routes.
  const places = new Set([region.name, region.name.split(' ').at(-1)!]);
  if (region.parentName && /특별시|광역시/.test(region.parentName)) {
    places.add(region.parentName);
    places.add(region.parentName.replace(/특별시|광역시/g, ''));
  }
  places.add(region.name.replace(/특별시|광역시|특별자치도/g, ''));
  const placeKeys = new Set([...places].map(serviceRoutePlaceKey));
  const routes = active
    .flatMap(getServiceRoutes)
    .filter(
      (route) =>
        route.indexPolicy !== 'NOINDEX' &&
        (placeKeys.has(serviceRoutePlaceKey(route.origin)) ||
          placeKeys.has(serviceRoutePlaceKey(route.destination))),
    )
    .map((route) => ({
      href: `/routes/${route.slug}`,
      title: route.label,
      description: `${route.origin}–${route.destination} ${route.serviceName}의 출발지 픽업, 운송편, 도착지 배송 조건을 확인합니다.`,
      suitableFor:
        '편도 방향과 접수 시각, 품목·포장 및 이용 가능한 운송편을 확인해 안내합니다.',
    }));
  return [...cards, ...routes];
}

export function regionFaqSchema(content: RegionSeoContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
