import { AxiosError } from "axios";
import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
} from "next-safe-action";

export const actionClient = createSafeActionClient({
  handleServerError(e) {
    if (e instanceof AxiosError) {
      if (e.response?.data.details) return e.response?.data.details;
      if (e.response?.data.details) return e.response?.data.details;
      return e.response?.data.message;
    }
    throw DEFAULT_SERVER_ERROR_MESSAGE;
  },
});
