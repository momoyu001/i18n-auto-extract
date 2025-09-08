import path from 'path'

export interface PathKeyGeneratorOptions {
  /** 源码根目录 */
  srcRoot: string
  /** 页面目录名称，如 'pages' 或 'views'，默认为 'views' */
  pagesDir?: string
}

/**
 * 路径到 Key 的生成器
 * 用于统一管理文件路径到国际化 key 的转换规则
 */
export class PathKeyGenerator {
  private options: Required<PathKeyGeneratorOptions>

  constructor(options: PathKeyGeneratorOptions) {
    this.options = {
      pagesDir: 'views',
      ...options
    }
  }

  /**
   * 将文件路径转换为国际化 key
   * 
   * 规则：
   * 1. 页面目录（views/pages）：
   *    - 第一层子目录作为主 key
   *    - 如果子目录下只有单个文件：views/user/profile.vue → user
   *    - 如果有第二层目录：views/supplier/asset/* → supplier.asset
   * 
   * 2. 其他目录（utils、components等）：
   *    - 所有文案平铺在同一个目录 key 下
   *    - utils/constants.ts → utils
   *    - components/form/UserForm.vue → components
   */
  generateKey(filePath: string, allFilePaths?: string[]): string {
    const relativePath = path.relative(this.options.srcRoot, filePath)
    const dir = path.dirname(relativePath)
    const name = path.basename(relativePath, path.extname(relativePath))

    // 获取路径各部分
    const pathParts = dir === "." ? [] : dir.split(path.sep)
    
    if (pathParts.length === 0) {
      // 如果文件在 src 根目录，直接使用文件名
      return name
    }

    const firstDir = pathParts[0]
    
    // 判断是否为页面目录（pages 或 views）
    if (firstDir === this.options.pagesDir) {
      return this.generatePageKey(pathParts, name, allFilePaths)
    } else {
      return this.generateNonPageKey(pathParts)
    }
  }

  /**
   * 生成页面目录的 key
   * 
   * 例子：
   * - views/user/profile.vue (单文件) → user
   * - views/supplier/index.vue → supplier
   * - views/supplier/asset/list.vue → supplier.asset
   * - views/supplier/asset/detail.vue → supplier.asset
   */
  private generatePageKey(pathParts: string[], fileName: string, allFilePaths?: string[]): string {
    if (pathParts.length < 2) {
      // 例如：views/login.vue → views.login
      return `${pathParts[0]}.${fileName}`
    }

    const pageMainKey = pathParts[1] // 第一层子目录作为主 key
    
    if (pathParts.length === 2) {
      // 直接在页面主目录下的文件
      if (allFilePaths) {
        // 检查同级目录下是否只有这一个文件
        const siblingFiles = this.getSiblingFiles(pathParts, allFilePaths)
        if (siblingFiles.length === 1) {
          // 只有一个文件，直接使用主目录名
          return pageMainKey
        }
      }
      
      // 多个文件的情况，需要区分文件名
      if (fileName === 'index') {
        return pageMainKey
      } else {
        return `${pageMainKey}.${fileName}`
      }
    } else {
      // 有第二层目录
      // 例如：views/supplier/asset/list.vue → supplier.asset
      const subDir = pathParts[2]
      return `${pageMainKey}.${subDir}`
    }
  }

  /**
   * 获取同级目录下的所有文件
   */
  private getSiblingFiles(pathParts: string[], allFilePaths: string[]): string[] {
    const targetDir = pathParts.join(path.sep)
    
    return allFilePaths
      .map(fp => path.relative(this.options.srcRoot, fp))
      .filter(relativePath => {
        const dir = path.dirname(relativePath)
        return dir === targetDir
      })
  }

  /**
   * 生成非页面目录的 key
   * 
   * 例子：
   * - utils/constants.ts → utils
   * - utils/helpers.ts → utils
   * - components/Header.vue → components
   * - components/form/UserForm.vue → components
   * - stores/user.ts → stores
   */
  private generateNonPageKey(pathParts: string[]): string {
    // 非页面目录：所有文案平铺在同一个目录 key 下
    return pathParts[0]
  }

  /**
   * 更新配置
   */
  updateOptions(options: Partial<PathKeyGeneratorOptions>): void {
    this.options = {
      ...this.options,
      ...options
    }
  }

  /**
   * 获取当前配置
   */
  getOptions(): Required<PathKeyGeneratorOptions> {
    return { ...this.options }
  }
}

/**
 * 创建路径 key 生成器的便捷函数
 */
export function createPathKeyGenerator(options: PathKeyGeneratorOptions): PathKeyGenerator {
  return new PathKeyGenerator(options)
}

/**
 * 直接生成 key 的便捷函数
 */
export function generatePathKey(filePath: string, options: PathKeyGeneratorOptions): string {
  const generator = new PathKeyGenerator(options)
  return generator.generateKey(filePath)
}
