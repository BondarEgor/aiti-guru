import s from "./styles.module.css";

type Props = {
  width?: number | string;
  height?: number | string;
  radius?: number;
};

export const Skeleton = ({
  width = "100%",
  height = 16,
  radius = 6,
}: Props) => {
  return (
    <div
      className={s.skeleton}
      style={{
        width,
        height,
        borderRadius: radius,
      }}
    />
  );
};
