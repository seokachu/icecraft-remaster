import S from "@/style/mainpage/main.module.css";

const SKELETON_COUNT = 3;

const RoomListSkeleton = () => {
  return (
    <ul className={S.roomList} aria-busy="true" aria-label="방 목록 불러오는 중">
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <li key={index} className={S.roomListLoading} />
      ))}
    </ul>
  );
};

export default RoomListSkeleton;
