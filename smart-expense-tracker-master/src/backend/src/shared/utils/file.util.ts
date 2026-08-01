export class FileUtil {
  static getFileName(fileName: string) {
    return fileName.toLowerCase().replace(/\s+/g, '-');
  }
}
