export class ResponseUtil {
  static success(data: unknown) {
    return { success: true, data };
  }
}
