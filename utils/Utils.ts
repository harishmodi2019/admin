import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const validateEmptyArray = (value: any) => {
  if (value.length === 0) {
    return "Image is required";
  }
  return true;
};

export const generateRandomClientId = (): number => {
  const clientIdLength = 10;
  let clientId = 0;

  for (let i = 0; i < clientIdLength; i++) {
    clientId = clientId * 10 + Math.floor(Math.random() * 10);
  }

  return clientId;
};

export const checkImageOrNot = (name: string) => {
  const extension = name.split(".");
  if (
    ["jpeg", "jpg", "png", "gif", "svg"].includes(extension[1]?.toLowerCase())
  )
    return true;
  return false;
};

export const handleTargetNewWindow = (
  url: string,
  predict_id: number | null,
  camera_id: number | null,
  type: string,
  clientId: number | null,
  input: string,
  output: string,
  positionIndex: number, // Added for positioning,
  webcam_id?: string | null,
) => {
  const screenWidth = window.screen.width;
  const screenHeight = window.screen.height;

  const positions = [
    { left: 0, top: 0 }, // Top-left
    { left: screenWidth / 2, top: 0 }, // Top-right
    { left: 0, top: screenHeight / 2 }, // Bottom-left
    { left: screenWidth / 2, top: screenHeight / 2 }, // Bottom-right
  ];

  const { left, top } = positions[positionIndex % 4];

  const uniqueWindowName = `stream_${predict_id}_${camera_id}_${Date.now()}`;

  const newWindow = window.open(
    `/${url}?predict_id=${predict_id}&camera_id=${camera_id}&webcam_id=${webcam_id}&type=${type}&clientId=${clientId}&input=${input}&output=${output}`,
    uniqueWindowName,
    `width=${screenWidth / 2},height=${screenHeight / 2},left=${left},top=${top}`,
  );

  // Focus the new window
  if (newWindow) {
    newWindow.focus(); // Ensures window is brought to the front
    setInterval(() => newWindow.focus(), 100); // Ensures focus stays on top
  }
};

export const mediaExtensions = [
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "mp4",
  "avi",
  "mov",
  "mkv",
];

const baseWebSocketUrl = process.env.NEXT_PUBLIC_BASE_WEBSOCKET_URL;

export const inputSocketUrl = (
  camera_id: number,
  clientIdOutput: number,
): string => {
  return `${baseWebSocketUrl}/ws/cv/camera/input/${camera_id}/${clientIdOutput}`;
};

export const outputSocketUrl = (
  predict_id: number,
  camera_id: number,
  clientIdOutput: number,
): string => {
  const camera = camera_id ? `?camera_id=${camera_id}` : "";
  return `${baseWebSocketUrl}/ws/cv/${predict_id}/${clientIdOutput}${camera}`;
};

export const nlpSocketUrl = (predict_id: number, clientId: number): string => {
  return `${baseWebSocketUrl}/ws/nlp/${predict_id}/${clientId}`;
};

export const convertBlobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = () => {
      const base64data = reader.result as string;
      resolve(base64data);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const blobToBytes = async (blob: Blob) => {
  const buffer = await blob.arrayBuffer();
  return new Uint8Array(buffer);
};

const convertToEmbedUrl = (url: string): string | null => {
  const regex =
    /(?:https?:\/\/(?:www\.)?youtube\.com\/(?:[^\/]+\/[^\s]+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);

  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }

  return null; // Return null if no valid YouTube URL was found
};

export default convertToEmbedUrl;

export const calculateTotalPages = (
  totalRecords: number,
  pageSize: number,
): number => {
  if (pageSize <= 0) return 0; // Avoid division by zero
  return Math.ceil(totalRecords / pageSize);
};

export const generateRandomShades = () => {
  const baseColors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "gray",
    "pink",
    "indigo",
    "teal",
    "orange",
  ];
  const randomBase = baseColors[Math.floor(Math.random() * baseColors.length)];

  const colorShades: Record<string, { parent: string; child: string }> = {
    red: { parent: "#991B1B", child: "#F87171" },
    blue: { parent: "#1E3A8A", child: "#93C5FD" },
    green: { parent: "#166534", child: "#86EFAC" },
    yellow: { parent: "#B45309", child: "#FDE68A" },
    purple: { parent: "#5B21B6", child: "#D8B4FE" },
    gray: { parent: "#374151", child: "#D1D5DB" },
    pink: { parent: "#9D174D", child: "#F9A8D4" },
    indigo: { parent: "#312E81", child: "#A5B4FC" },
    teal: { parent: "#115E59", child: "#5EEAD4" },
    orange: { parent: "#9A3412", child: "#FDBA74" },
  };

  return colorShades[randomBase];
};

export const replaceSpaces = (str: string, separator: string = "-"): string => {
  return str?.toString().trim().toLowerCase().split(/\s+/).join(separator);
};
