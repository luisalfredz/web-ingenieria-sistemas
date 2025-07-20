import { Video } from "@/types/videos";
import { CardHeader } from "./ui/card";
import parse from "html-react-parser";
import CardCustom from "./CardCustom";
import CardTitleCustom from "./CardTitleCustom";
import CardDescriptionCustom from "./CardDescriptionCustom";

interface CardVideoProps {
  video: Video;
}

const CardVideo = ({ video }: CardVideoProps) => {
  return (
    <CardCustom className="h-full shadow-lg hover:shadow-xl border-0 opacity-90">
      <iframe src={video.video_enlace} className="w-full h-64 rounded-lg" />
      <CardHeader className="opacity-90">
        <CardTitleCustom>{video.video_titulo}</CardTitleCustom>
        <CardDescriptionCustom>
          {parse(video.video_breve_descripcion)}
        </CardDescriptionCustom>
      </CardHeader>
    </CardCustom>
  );
};

export default CardVideo;
