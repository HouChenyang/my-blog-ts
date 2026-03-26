import {
  CalendarOutlined,
  ClockCircleOutlined,
  CommentOutlined,
  EyeOutlined,
  FileTextOutlined,
  FolderOutlined,
  HomeOutlined,
  LikeOutlined,
  LinkOutlined,
  QqOutlined,
  ShareAltOutlined,
  StarFilled,
  StarOutlined,
  UserOutlined,
  WechatOutlined,
  WeiboOutlined,
} from '@ant-design/icons';
import { history, useParams } from '@umijs/max';
import {
  Alert,
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  message,
  Row,
  Spin,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { useEffect, useState } from 'react';
import styles from './index.less';

const { Title, Paragraph, Text } = Typography;
const { TabPane } = Tabs;

// 模拟API接口
const getArticleDetail = async (id: string) => {
  console.log('Fetching article with ID:', id);

  // 检查ID是否有效
  if (!id) {
    throw new Error('Invalid article ID');
  }

  // 这里应该是实际的API调用
  // return await request(`/api/articles/${id}`);

  // 模拟数据
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Article data fetched successfully');
      resolve({
        id,
        title: '深入理解 React Hooks 的工作原理',
        author: {
          name: 'HouChenyang',
          avatar:
            'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
          bio: '前端开发工程师，热爱技术分享',
          level: 5,
          followers: 1234,
          articles: 56,
          likes: 2345,
          isFollowed: false,
        },
        publishTime: '2023-06-15 14:30',
        readTime: '8 分钟',
        views: 1234,
        likes: 56,
        collects: 23,
        comments: 12,
        category: 'React',
        tags: ['React', 'Hooks', 'JavaScript'],
        content: `
# 深入理解 React Hooks 的工作原理

React Hooks 是 React 16.8 引入的新特性，它允许你在不编写 class 的情况下使用 state 以及其他的 React 特性。

## Hooks 的动机

在组件之间复用状态逻辑很难，复杂的组件变得难以理解，class 组件可能会让人困惑。

## useState 和 useEffect

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## 自定义 Hooks

通过自定义 Hooks，可以将组件逻辑提取到可重用的函数中。

## Hooks 的规则

Hooks 有两个重要的规则：
1. 只能在函数最外层调用 Hook，不要在循环、条件判断或者子函数中调用
2. 只能在 React 的函数组件或自定义 Hook 中调用 Hook

## 总结

React Hooks 是一个强大的功能，它使函数组件拥有了状态管理和生命周期方法的能力，让代码更加简洁和易于维护。
        `,
      });
    }, 500);
  });
};

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  console.log('Article ID from params:', id);

  // 使用 useState 和 useEffect 替代 useRequest
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [liked, setLiked] = useState<boolean>(false);
  const [collected, setCollected] = useState<boolean>(false);
  const [followed, setFollowed] = useState<boolean>(false);
  const [shareVisible, setShareVisible] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('1');

  useEffect(() => {
    console.log('useEffect triggered with ID:', id);

    if (!id) {
      setError('未找到文章ID');
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Starting to fetch article...');
        const data = await getArticleDetail(id);
        console.log('Article data received:', data);
        setArticle(data);
        setFollowed(data.author.isFollowed);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch article:', err);
        setError('获取文章详情失败');
        setLoading(false);
        message.error('获取文章详情失败');
      }
    };

    fetchArticle();
  }, [id]);

  console.log(
    'Current state - article:',
    article,
    'loading:',
    loading,
    'error:',
    error,
  );

  const handleLike = () => {
    setLiked(!liked);
    message.success(liked ? '已取消点赞' : '感谢您的点赞！');
  };

  const handleCollect = () => {
    setCollected(!collected);
    message.success(collected ? '已取消收藏' : '收藏成功！');
  };

  const handleFollow = () => {
    setFollowed(!followed);
    message.success(followed ? '已取消关注' : '关注成功！');
  };

  const handleShare = (platform: string) => {
    message.success(`已分享到${platform}`);
    setShareVisible(false);
  };

  const handleCopyLink = () => {
    message.success('文章链接已复制到剪贴板');
    setShareVisible(false);
  };

  const handleBack = () => {
    history.back();
  };

  // 显示加载状态
  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Spin size="large" />
        <div className={styles.loadingText}>文章加载中...</div>
      </div>
    );
  }

  // 显示错误状态
  if (error) {
    return (
      <div className={styles.errorContainer}>
        <Alert
          message="错误"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={handleBack}>
              返回
            </Button>
          }
        />
      </div>
    );
  }

  // 如果没有文章数据，显示提示
  if (!article) {
    return (
      <div className={styles.errorContainer}>
        <Alert
          message="提示"
          description="未找到文章数据"
          type="warning"
          showIcon
          action={
            <Button size="small" onClick={handleBack}>
              返回
            </Button>
          }
        />
      </div>
    );
  }

  // 简单的Markdown解析函数
  const parseMarkdown = (markdown: string) => {
    const lines = markdown.split('\n');
    const result = [];
    let inCodeBlock = false;
    let codeContent = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // 处理代码块
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          result.push(
            <pre key={`code-${i}`} className={styles.codeBlock}>
              <code>{codeContent}</code>
            </pre>,
          );
          codeContent = '';
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        codeContent += line + '\n';
        continue;
      }

      // 处理标题
      if (line.startsWith('# ')) {
        result.push(
          <Title key={`h1-${i}`} level={1} className={styles.markdownH1}>
            {line.substring(2)}
          </Title>,
        );
        continue;
      }
      if (line.startsWith('## ')) {
        result.push(
          <Title key={`h2-${i}`} level={2} className={styles.markdownH2}>
            {line.substring(3)}
          </Title>,
        );
        continue;
      }
      if (line.startsWith('### ')) {
        result.push(
          <Title key={`h3-${i}`} level={3} className={styles.markdownH3}>
            {line.substring(4)}
          </Title>,
        );
        continue;
      }

      // 处理空行
      if (line.trim() === '') {
        result.push(<div key={`empty-${i}`} className={styles.emptyLine} />);
        continue;
      }

      // 处理列表项
      if (line.trim().startsWith('- ')) {
        result.push(
          <div key={`list-${i}`} className={styles.listItem}>
            <span className={styles.bullet}>•</span>
            <span>{line.trim().substring(2)}</span>
          </div>,
        );
        continue;
      }

      // 处理普通段落
      result.push(
        <Paragraph key={`p-${i}`} className={styles.markdownP}>
          {line}
        </Paragraph>,
      );
    }

    return result;
  };

  return (
    <div className={styles.articleDetail}>
      <Row gutter={[16, 16]}>
        <Col xs={0} sm={0} md={0} lg={2} xl={2}>
          <div className={styles.sidebarLeft}>
            <div className={styles.sidebarItem}>
              <Tooltip title="首页">
                <Button
                  type="text"
                  icon={<HomeOutlined />}
                  onClick={handleBack}
                  className={styles.sidebarButton}
                >
                  首页
                </Button>
              </Tooltip>
            </div>
            <div className={styles.sidebarItem}>
              <Tooltip title="点赞">
                <Button
                  type={liked ? 'primary' : 'default'}
                  icon={<LikeOutlined />}
                  onClick={handleLike}
                  className={
                    liked ? styles.sidebarButtonActive : styles.sidebarButton
                  }
                >
                  {article.likes + (liked ? 1 : 0)}
                </Button>
              </Tooltip>
            </div>
            <div className={styles.sidebarItem}>
              <Tooltip title="收藏">
                <Button
                  type={collected ? 'primary' : 'default'}
                  icon={collected ? <StarFilled /> : <StarOutlined />}
                  onClick={handleCollect}
                  className={
                    collected
                      ? styles.sidebarButtonActive
                      : styles.sidebarButton
                  }
                >
                  {article.collects + (collected ? 1 : 0)}
                </Button>
              </Tooltip>
            </div>
            <div className={styles.sidebarItem}>
              <Tooltip title="评论">
                <Button
                  icon={<CommentOutlined />}
                  className={styles.sidebarButton}
                >
                  {article.comments}
                </Button>
              </Tooltip>
            </div>
            <div className={styles.sidebarItem}>
              <Tooltip title="分享">
                <Button
                  icon={<ShareAltOutlined />}
                  onClick={() => setShareVisible(!shareVisible)}
                  className={styles.sidebarButton}
                >
                  分享
                </Button>
              </Tooltip>
            </div>

            {shareVisible && (
              <div className={styles.sharePanel}>
                <div className={styles.shareTitle}>分享到</div>
                <div className={styles.shareButtons}>
                  <Tooltip title="分享到微信">
                    <Button
                      icon={<WechatOutlined />}
                      className={styles.shareButton}
                      onClick={() => handleShare('微信')}
                    >
                      微信
                    </Button>
                  </Tooltip>

                  <Tooltip title="分享到QQ">
                    <Button
                      icon={<QqOutlined />}
                      className={styles.shareButton}
                      onClick={() => handleShare('QQ')}
                    >
                      QQ
                    </Button>
                  </Tooltip>

                  <Tooltip title="分享到微博">
                    <Button
                      icon={<WeiboOutlined />}
                      className={styles.shareButton}
                      onClick={() => handleShare('微博')}
                    >
                      微博
                    </Button>
                  </Tooltip>

                  <Tooltip title="复制链接">
                    <Button
                      icon={<LinkOutlined />}
                      className={styles.shareButton}
                      onClick={handleCopyLink}
                    >
                      复制链接
                    </Button>
                  </Tooltip>
                </div>
              </div>
            )}
          </div>
        </Col>

        <Col xs={24} sm={24} md={24} lg={16} xl={16}>
          <div className={styles.articleContainer}>
            <div className={styles.articleHeader}>
              <div className={styles.categoryTag}>
                <Tag color="blue">{article.category}</Tag>
              </div>

              <h1 className={styles.articleTitle}>{article.title}</h1>

              <div className={styles.articleMeta}>
                <div className={styles.publishInfo}>
                  <div className={styles.metaItem}>
                    <CalendarOutlined />
                    <span>{article.publishTime}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <ClockCircleOutlined />
                    <span>{article.readTime}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <EyeOutlined />
                    <span>{article.views} 阅读</span>
                  </div>
                </div>
              </div>

              <div className={styles.tags}>
                {article.tags.map((tag: string) => (
                  <Tag key={tag} className={styles.tag}>
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>

            <div className={styles.articleContent}>
              {parseMarkdown(article.content)}
            </div>

            <div className={styles.articleFooter}>
              <div className={styles.copyright}>
                <Text type="secondary">本文为原创文章，转载请注明出处</Text>
              </div>
            </div>
          </div>

          <div className={styles.commentsSection}>
            <Card className={styles.commentsCard}>
              <Tabs activeKey={activeTab} onChange={setActiveTab}>
                <TabPane tab={`全部评论 (${article.comments})`} key="1">
                  <div className={styles.commentsList}>
                    {/* 这里可以添加评论列表组件 */}
                    <div className={styles.emptyComments}>
                      <CommentOutlined />
                      <div>暂无评论，快来抢沙发吧！</div>
                    </div>
                  </div>
                </TabPane>
                <TabPane tab={`我的评论`} key="2">
                  <div className={styles.commentsList}>
                    <div className={styles.emptyComments}>
                      <div>您还没有发表过评论</div>
                    </div>
                  </div>
                </TabPane>
              </Tabs>
            </Card>
          </div>
        </Col>

        <Col xs={0} sm={0} md={0} lg={6} xl={6}>
          <div className={styles.sidebarRight}>
            <Card bordered={false} className={styles.authorCard}>
              <div className={styles.authorInfo}>
                <Avatar
                  src={article.author.avatar}
                  icon={<UserOutlined />}
                  size={64}
                />
                <div className={styles.authorDetails}>
                  <div className={styles.authorName}>
                    {article.author.name}
                    <span className={styles.authorLevel}>
                      Lv.{article.author.level}
                    </span>
                  </div>
                  <div className={styles.authorBio}>{article.author.bio}</div>
                </div>
                <Button
                  type={followed ? 'default' : 'primary'}
                  className={styles.followButton}
                  onClick={handleFollow}
                >
                  {followed ? '已关注' : '关注'}
                </Button>
              </div>

              <Divider className={styles.authorDivider} />

              <div className={styles.authorStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {article.author.articles}
                  </div>
                  <div className={styles.statLabel}>文章</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {article.author.followers}
                  </div>
                  <div className={styles.statLabel}>粉丝</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>{article.author.likes}</div>
                  <div className={styles.statLabel}>获赞</div>
                </div>
              </div>
            </Card>

            <Card bordered={false} className={styles.relatedCard}>
              <div className={styles.sidebarTitle}>
                <FileTextOutlined /> 相关文章
              </div>
              <div className={styles.relatedArticles}>
                {[1, 2, 3].map((item) => (
                  <div key={item} className={styles.relatedArticle}>
                    <div className={styles.relatedArticleTitle}>
                      React Hooks 最佳实践指南
                    </div>
                    <div className={styles.relatedArticleMeta}>
                      <span>2023-06-10</span>
                      <span>892 阅读</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card bordered={false} className={styles.tagsCard}>
              <div className={styles.sidebarTitle}>
                <FolderOutlined /> 热门标签
              </div>
              <div className={styles.hotTags}>
                {[
                  'React',
                  'Vue',
                  'TypeScript',
                  'JavaScript',
                  'CSS',
                  'Node.js',
                  'Webpack',
                  'Vite',
                ].map((tag) => (
                  <Tag key={tag} className={styles.hotTag}>
                    {tag}
                  </Tag>
                ))}
              </div>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  );
}
