import type en from './en'

export default {
  name: '김정훈', other: 'Jung Hun Kim', city: '서울, 대한민국',
  jobTitle: 'Backend Engineer',
  intro: '약 10개월간 Java와 Kotlin으로 Spring Boot 기반 서비스를 개발했습니다. 코텍에서는 연구자 이름 검색 쿼리의 평균 실행 시간을 64% 줄이고, 사용자가 검색 결과를 기다리는 동안 다른 작업을 할 수 있도록 AI 검색을 비동기로 전환했습니다. JUnit의 버그를 수정하고 Project Reactor의 코드를 리팩터링했습니다.',
  skills: '기술 스택', groups: ['프로그래밍 언어', '프레임워크', '데이터베이스 및 메시징', '클라우드 및 인프라', '테스트 및 배포'],
  nav: { experience: '경력', projects: '프로젝트', source: '오픈소스', about: '학력 및 활동' },
  experience: '경력', projects: '개인 프로젝트', source: '오픈소스 기여',
  reviews: [
    '필드에는 주입할 수 있는 null을 생명주기 메서드에서는 거부하는 회귀 오류가 있었습니다. 불필요한 null 검사를 없애고 반환 타입에 @Nullable을 명시했습니다. 실행 전후 메서드에 모두 null이 전달되는지 통합 테스트로 검증했습니다.',
    '공백 제거 옵션을 꺼도 공백만 있는 CSV 필드가 null로 바뀌었습니다. 이 경우 빈 문자열만 검사하도록 수정하고, 따옴표 없는 공백은 보존하되 빈 필드는 null로 처리하는지 회귀 테스트를 추가했습니다.',
    'Publisher 처리와 스레드 로컬 컨텍스트 복원 동작은 유지하면서 Mono.wrap()과 Mono.fromDirect()의 중첩 조건문과 반환 흐름을 단순화했습니다.',
    'Mono.subscribe()의 catch 블록에서 오류를 보고하고 메서드가 끝나는 지점에 있던 불필요한 return을 제거했습니다. 예외 처리 동작은 그대로 유지했습니다.'
  ],
  education: '학력', degree: '국제 호텔경영학 학사 · BA (Hons) International Hospitality Management',
  activities: '활동', entries: [
    ['야놀자 백엔드 부트캠프', '최종 프로젝트에서 백엔드 팀을 이끌었고, 팀은 전체 2위를 기록했습니다.'],
    ['CS 및 객체지향 프로그래밍 스터디', '컴퓨터 과학과 객체지향 설계 스터디를 운영하고 함께 코드를 작성하는 모임을 열었습니다.'],
    ['학습 기록', '알고리즘, 운영체제, 네트워크, Spring과 데이터베이스의 동작 원리를 정리합니다. 동시성과 도메인 모델링을 공부하며 겪은 오류와 해결 과정도 기록합니다.'],
    ['식음료 매니저 · IHTTI, 스위스', '여러 나라에서 온 동료들과 협업하며 영어로 고객의 불편 사항을 해결했습니다.']
  ],
  present: '현재', qualifications: '자격증 및 언어', certificate: '리눅스마스터 2급', languages: '한국어 (모국어) · 영어 (유창) · 프랑스어 (초급)',
  contact: '연락처', email: '이메일', resume: '이력서 PDF', download: '이력서 다운로드', menu: '메뉴', skip: '본문으로 이동', theme: '다크 모드', top: '맨 위로', more: '상세 보기', issue: '이슈', related: '선행 PR',
  back: '목록으로', contents: '목차', next: '다음', overview: '개요', architecture: '기능 구조', contributions: '주요 기여', challenges: '기술적 문제와 해결 과정',
  problem: '문제', investigation: '원인 분석', decision: '판단 근거', action: '구현', result: '결과', lesson: '배운 점',
} satisfies typeof en
