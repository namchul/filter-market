/**
 * 광고 설정
 * - 남철님 애드센스 게시자 ID (차이나포텐과 동일 계정)
 * - 광고 단위 ID는 환경변수로 넣으면 실제 광고가 뜨고,
 *   없으면 "광고 영역" 자리 표시만 보입니다.
 */
export const ADSENSE_PUBLISHER_ID = "ca-pub-3759470789709783";

export const ADSENSE_SLOT_HOME = process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME ?? "";
export const ADSENSE_SLOT_DETAIL = process.env.NEXT_PUBLIC_ADSENSE_SLOT_DETAIL ?? "";
