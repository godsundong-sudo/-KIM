// Apps Script 웹앱 배포 URL (구글시트 서버). 비워 두면 서버 없이 이 기기에서만 저장하는 체험 모드로 동작합니다.
const API_URL = 'https://script.google.com/macros/s/AKfycbwulsXWMZpaPYX9SfQKs3DtImIB1ky9RUJcSVy3u-Kn9V2AYhyBny0qfi5RGhWCvUtfhw/exec';

// 에버 순위 옆 "비고" 칸: 순위 순서대로 붙는 이름 (시트의 1군/2군/똥/설사와 같음). 인원이 바뀌면 여기서 고치세요.
const TIER_LABELS = ['1군', '1군', '2군', '2군', '개똥벌레 절친', '쥐 사체', '똥', '설사'];

// 사진 등록 설정 (선택). 사진을 이 크기(긴 변, px)로 줄여 서버에 보내요. 실제 사진으로 시험해 보니 1600은 부족하고 2000에서 6줄 모두 맞았어요 (사진 1장 약 1.5원).
const PHOTO_MAX_EDGE = 2000;
// 시즌MVP 점수제: 부문별 1위·2위·3위에게 주는 점수 (합산 1위가 시즌 MVP, 동점이면 최근 20게임 에버가 높은 쪽)
const MVP_POINTS = [5, 3, 1];
// 시즌MVP '스트라이크왕'에 오르려면 필요한 최소 프레임 등록 게임 수 (게임당 평균으로 순위를 매김)
const STRIKE_MIN_GAMES = 10;
// 시즌MVP '스페어왕'에 오르려면 필요한 최소 스페어 기회 수
const SPARE_MIN_CHANCES = 15;
