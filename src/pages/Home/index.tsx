import {
  CalendarOutlined,
  EyeOutlined,
  FolderOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Avatar, Badge, Card, Divider, Tag, Typography } from 'antd';
import styles from './index.less';

const { Title, Paragraph, Text } = Typography;

// 模拟文章数据（掘金风格）
const articleList = [
  {
    id: 1,
    title: '我用 Umi Max 搭建了一个专业技术博客',
    desc: '从零到一，基于 UmiMax + Antd 打造高性能前端博客，支持 Markdown、暗黑模式、评论系统，全程干货无废话...',
    tags: ['Umi', 'React', '前端架构'],
    date: '2026-03-26',
    view: 128,
    hot: true,
    category: '前端工程化',
    cover: 'https://picsum.photos/800/200?random=1',
  },
  {
    id: 2,
    title: 'TypeScript 高级类型实战总结',
    desc: 'Partial、Required、Pick、Omit、Extract、Exclude 等工具类型手写解析，结合实际业务场景讲解，前端进阶必备...',
    tags: ['TypeScript', '进阶'],
    date: '2026-03-25',
    view: 256,
    category: 'TypeScript',
    cover: 'https://picsum.photos/800/200?random=2',
  },
  {
    id: 3,
    title: 'Umi4 性能优化实战：从 3s 到 500ms',
    desc: '深入分析 Umi 项目打包慢、首屏加载久的问题，通过拆包、预加载、按需引入等手段，将首屏加载优化至 500ms 内...',
    tags: ['Umi', '性能优化', '前端工程化'],
    date: '2026-03-24',
    view: 384,
    hot: true,
    category: '性能优化',
    cover: 'https://picsum.photos/800/200?random=3',
  },
];

// 模拟标签数据（掘金顶部筛选）
const tagList = [
  { name: '全部', active: true },
  { name: 'React' },
  { name: 'TypeScript' },
  { name: 'Umi' },
  { name: '前端架构' },
  { name: '性能优化' },
];

// 模拟归档数据
const archiveList = [
  { month: '2026 年 03 月', count: 3 },
  { month: '2026 年 02 月', count: 5 },
  { month: '2026 年 01 月', count: 4 },
];

// 热门标签
const hotTagList = ['React', 'TypeScript', 'Umi', 'Vite', 'Antd', '性能优化'];

export default function IndexPage() {
  // 跳转到文章详情页
  const handleArticleClick = (id: number) => {
    history.push(`/article/${id.toString()}`);
  };

  return (
    <div className={styles.blogWrapper}>
      {/* 掘金风格核心容器 */}
      <div className={styles.blogContainer}>
        {/* 左侧主内容区 */}
        <div className={styles.mainContent}>
          {/* 掘金同款顶部标签筛选栏 */}
          <div className={styles.tagFilterBar}>
            {tagList.map((tag, index) => (
              <Tag
                key={index}
                className={`${styles.filterTag} ${
                  tag.active ? styles.activeTag : ''
                }`}
                bordered={false}
              >
                {tag.name}
              </Tag>
            ))}
          </div>

          {/* 文章列表 */}
          <div className={styles.articleList}>
            {articleList.map((item) => (
              <Card
                key={item.id}
                hoverable
                className={styles.articleCard}
                bordered={false}
                cover={
                  <img
                    alt={item.title}
                    src={item.cover}
                    className={styles.articleCover}
                  />
                }
                onClick={() => handleArticleClick(item.id)}
              >
                {/* 文章头部：分类 + 热门标签 */}
                <div className={styles.articleHeader}>
                  <Tag className={styles.categoryTag} bordered={false}>
                    <FolderOutlined size={12} style={{ marginRight: 4 }} />
                    {item.category}
                  </Tag>
                  {item.hot && (
                    <Badge.Ribbon
                      text="热门"
                      color="#ff7875"
                      className={styles.hotRibbon}
                    />
                  )}
                </div>

                {/* 文章标题 */}
                <Title level={4} className={styles.articleTitle}>
                  {item.title}
                </Title>

                {/* 文章摘要 */}
                <Paragraph
                  className={styles.articleDesc}
                  ellipsis={{ rows: 2 }}
                >
                  {item.desc}
                </Paragraph>

                {/* 文章底部：标签 + 元信息 */}
                <div className={styles.articleFooter}>
                  <div className={styles.articleTags}>
                    {item.tags.map((t, idx) => (
                      <Tag
                        key={idx}
                        className={styles.articleTag}
                        bordered={false}
                      >
                        {t}
                      </Tag>
                    ))}
                  </div>
                  <div className={styles.articleMeta}>
                    <Text className={styles.metaText}>
                      <CalendarOutlined size={12} style={{ marginRight: 4 }} />
                      {item.date}
                    </Text>
                    <Text className={styles.metaText}>
                      <EyeOutlined size={12} style={{ marginRight: 4 }} />
                      {item.view} 阅读
                    </Text>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* 右侧侧边栏（掘金同款） */}
        <div className={styles.sidebar}>
          {/* 作者信息卡片 */}
          <Card className={styles.authorCard} bordered={false}>
            <div className={styles.authorHeader}>
              <Avatar
                size={64}
                src="https://avatars.githubusercontent.com/u/1000000?v=4"
                className={styles.authorAvatar}
              />
              <div className={styles.authorInfo}>
                <Title level={5} className={styles.authorName}>
                  HouChenyang
                </Title>
                <Text className={styles.authorDesc}>
                  专注前端工程化、React、性能优化
                </Text>
              </div>
            </div>
            <Divider className={styles.sidebarDivider} />
            <div className={styles.authorStats}>
              <div className={styles.statItem}>
                <Text strong className={styles.statNum}>
                  12
                </Text>
                <Text className={styles.statLabel}>文章</Text>
              </div>
              <div className={styles.statItem}>
                <Text strong className={styles.statNum}>
                  3.2k
                </Text>
                <Text className={styles.statLabel}>阅读</Text>
              </div>
              <div className={styles.statItem}>
                <Text strong className={styles.statNum}>
                  86
                </Text>
                <Text className={styles.statLabel}>收藏</Text>
              </div>
            </div>
          </Card>

          {/* 文章归档模块 */}
          <Card className={styles.sidebarModule} bordered={false}>
            {/* 修复：level 改为 5 */}
            <Title level={5} className={styles.moduleTitle}>
              文章归档
            </Title>
            <div className={styles.archiveList}>
              {archiveList.map((item, index) => (
                <div key={index} className={styles.archiveItem}>
                  <Text className={styles.archiveMonth}>{item.month}</Text>
                  <Badge
                    count={item.count}
                    size="small"
                    className={styles.archiveBadge}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* 热门标签模块 */}
          <Card className={styles.sidebarModule} bordered={false}>
            {/* 修复：level 改为 5 */}
            <Title level={5} className={styles.moduleTitle}>
              热门标签
            </Title>
            <div className={styles.hotTagList}>
              {hotTagList.map((tag, index) => (
                <Tag key={index} className={styles.hotTag} bordered={false}>
                  {tag}
                </Tag>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
