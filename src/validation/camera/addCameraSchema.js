import z from "zod";

export const addCameraSchema = z.object({
  name: z.string(),
  streamURL: z.string({
    error: "Enter the RTSP URL or IP address of your camera",
  }),
  location: z.string(),
});
