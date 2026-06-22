// Centralized portfolio content — easy to customize in the future.
// All sample data is fictional and represents a Senior Data Analyst profile.

export const profile = {
  name: 'Minh Anh Trần',
  initials: 'MA',
  role: 'Senior Data Analyst',
  tagline: 'Biến dữ liệu thô thành quyết định kinh doanh',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  email: 'minhanh.tran@dataviz.dev',
  phone: '+84 90 123 4567',
  availability: 'Sẵn sàng cho dự án freelance & toàn thời gian',
  resumeUrl: '#',
  avatar: '/avatars/avatar.png',
  social: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
  bioShort:
    'Data Analyst với hơn 6 năm kinh nghiệm biến dữ liệu phức tạp thành insight hành động được. Chuyên gia về SQL, Python, Power BI và kể chuyện bằng dữ liệu.',
  bioLong: [
    'Tôi là một Data Analyst đam mê khám phá những câu chuyện ẩn sau các con số. Trong hơn 6 năm làm việc, tôi đã hỗ trợ các đội ngũ product, marketing và tài chính đưa ra quyết định dựa trên dữ liệu tại các công ty thương mại điện tử và fintech.',
    'Thế mạnh lớn nhất của tôi là kết hợp kỹ năng kỹ thuật (SQL, Python, dbt) với tư duy kinh doanh và khả năng trực quan hóa dữ liệu sắc bén. Tôi tin rằng một biểu đồ tốt có thể thay thế một báo cáo dài 50 trang.',
    'Tôi liên tục học hỏi các công nghệ mới — từ hiện đại hóa data warehouse đến ứng dụng machine learning cơ bản trong phân tích dự đoán — để mang lại giá trị thực sự cho doanh nghiệp.',
  ],
} as const

export const stats = [
  { label: 'Năm kinh nghiệm', value: 6, suffix: '+', icon: 'briefcase' },
  { label: 'Dự án hoàn thành', value: 48, suffix: '', icon: 'folder' },
  { label: 'Dashboard xây dựng', value: 120, suffix: '+', icon: 'layout-dashboard' },
  { label: 'Tốc độ query cải thiện', value: 73, suffix: '%', icon: 'trending-up' },
] as const

export type NavItem = { label: string; href: string }

export const navItems: NavItem[] = [
  { label: 'Trang chủ', href: '#home' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Đánh giá', href: '#testimonials' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Liên hệ', href: '#contact' },
]

export type SkillCategory = {
  title: string
  icon: string
  description: string
  skills: { name: string; level: number }[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Phân tích & Kể chuyện dữ liệu',
    icon: 'bar-chart-3',
    description: 'Khai phá, phân tích thống kê và trình bày insight thuyết phục.',
    skills: [
      { name: 'SQL / BigQuery', level: 95 },
      { name: 'Python (Pandas, NumPy)', level: 90 },
      { name: 'Thống kê & A/B Testing', level: 85 },
      { name: 'Data Storytelling', level: 92 },
    ],
  },
  {
    title: 'Trực quan hóa dữ liệu',
    icon: 'pie-chart',
    description: 'Thiết kế dashboard tương tác và báo cáo điều hành.',
    skills: [
      { name: 'Power BI', level: 93 },
      { name: 'Tableau', level: 88 },
      { name: 'Looker / LookML', level: 80 },
      { name: 'Recharts / D3.js', level: 75 },
    ],
  },
  {
    title: 'Kỹ thuật Dữ liệu',
    icon: 'database',
    description: 'Xây dựng pipeline ETL và mô hình dữ liệu đáng tin cậy.',
    skills: [
      { name: 'dbt', level: 85 },
      { name: 'Airflow', level: 78 },
      { name: 'Snowflake / BigQuery', level: 88 },
      { name: 'Python ETL', level: 82 },
    ],
  },
  {
    title: 'Kinh doanh & Tư duy',
    icon: 'lightbulb',
    description: 'Hiểu bối cảnh kinh doanh và chuyển hóa thành phân tích.',
    skills: [
      { name: 'Product Analytics', level: 88 },
      { name: 'Marketing Analytics', level: 85 },
      { name: 'Finance Analytics', level: 80 },
      { name: 'Quản lý stakeholder', level: 87 },
    ],
  },
]

// Radar chart data — competency profile
export const competencyRadar = [
  { area: 'SQL', value: 95 },
  { area: 'Python', value: 90 },
  { area: 'BI Tools', value: 91 },
  { area: 'Data Eng.', value: 82 },
  { area: 'Statistics', value: 85 },
  { area: 'Storytelling', value: 92 },
]

export type Project = {
  id: string
  title: string
  category: 'BI Dashboard' | 'Phân tích dự đoán' | 'ETL Pipeline' | 'A/B Testing'
  summary: string
  description: string
  tags: string[]
  metrics: { label: string; value: string }[]
  tools: string[]
  accent: string // chart color token
  period: string
  impact: string
  caseStudy?: {
    challenge: string
    approach: string[]
    outcome: string
    role: string
    duration: string
    team: string
  }
}

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Dashboard điều hành E-commerce',
    category: 'BI Dashboard',
    summary: 'Bảng điều khiển realtime theo dõi GMV, chuyển đổi và hành vi người dùng.',
    description:
      'Xây dựng suite dashboard điều hành tổng hợp dữ liệu từ 4 nguồn (web, app, CRM, kho) bằng Power BI + BigQuery. Dashboard phục vụ CEO và các Giám đốc với refresh 15 phút.',
    tags: ['Power BI', 'BigQuery', 'dbt', 'Realtime'],
    tools: ['Power BI', 'BigQuery', 'dbt', 'Airflow'],
    metrics: [
      { label: 'Giảm thời gian báo cáo', value: '85%' },
      { label: 'Người dùng nội bộ', value: '60+' },
      { label: 'Tần suất truy cập/tháng', value: '3.2K' },
    ],
    accent: 'var(--chart-1)',
    period: '2024',
    impact: 'Rút ngắn chu kỳ ra quyết định từ 5 ngày xuống 1 ngày.',
    caseStudy: {
      role: 'Lead Analyst',
      duration: '4 tháng',
      team: '5 người (1 PM, 2 engineer, 1 designer, 1 analyst)',
      challenge:
        'Ban điều hành phải chờ 5 ngày mỗi tháng để nhận báo cáo GMV từ 4 nguồn dữ liệu rời rạc (web, app, CRM, kho). Quyết định chậm trễ gây mất cơ hội kinh doanh.',
      approach: [
        'Thiết kế layered semantic model trong dbt với 3 tầng: staging, intermediate, mart.',
        'Lập lịch ELT Airflow refresh mỗi 15 phút từ BigQuery, alert tự động khi data freshness giảm.',
        'Xây dựng 12 trang dashboard Power BI phân theo vai trò: CEO, COO, Head of Growth, Head of Ops.',
        'Triển khai row-level security đảm bảo mỗi BU chỉ thấy dữ liệu của mình.',
      ],
      outcome:
        '60+ leader nội bộ tự phục vụ insight, đội analytics giảm 85% thời gian làm báo cáo ad-hoc, CEO có thể drill-down đến SKU trong 3 click.',
    },
  },
  {
    id: 'p2',
    title: 'Mô hình dự đoán rời bỏ khách hàng',
    category: 'Phân tích dự đoán',
    summary: 'Dự đoán khách hàng có nguy cơ rời bỏ 30 ngày trước với độ chính xác 89%.',
    description:
      'Phát triển pipeline feature engineering và mô hình phân loại bằng Python (scikit-learn). Tích hợp kết quả vào CRM để đội retention chủ động tiếp cận.',
    tags: ['Python', 'scikit-learn', 'Feature Eng.', 'CRM'],
    tools: ['Python', 'scikit-learn', 'Pandas', 'Snowflake'],
    metrics: [
      { label: 'AUC Score', value: '0.89' },
      { label: 'Giảm churn', value: '23%' },
      { label: 'Khách hàng giữ chân', value: '1.4K' },
    ],
    accent: 'var(--chart-2)',
    period: '2023',
    impact: 'Tiết kiệm ước tính 2.1 tỷ VND doanh thu mất khách hàng/năm.',
    caseStudy: {
      role: 'Data Analyst (ML)',
      duration: '3 tháng',
      team: '4 người (1 DS, 2 analyst, 1 CRM engineer)',
      challenge:
        'Tỷ lệ rời bỏ khách hàng (churn) đạt 8.4%/tháng, đội retention chỉ tiếp cận khi khách đã hủy — quá muộn.',
      approach: [
        'Trích xuất 47 features từ dữ liệu giao dịch, đăng nhập, support ticket 6 tháng gần nhất.',
        'So sánh 4 mô hình (Logistic, RF, XGBoost, LightGBM) — chọn XGBoost với AUC 0.89.',
        'Sử dụng SHAP values để giải thích top feature ảnh hưởng đến churn cho stakeholder.',
        'Tích hợp danh sách top-risk 200 khách/ngày vào CRM qua API, trigger workflow retention.',
      ],
      outcome:
        'Giảm churn từ 8.4% xuống 6.5%, giữ chân 1.400+ khách trong 6 tháng, tiết kiệm 2.1 tỷ VND doanh thu dự kiến mất.',
    },
  },
  {
    id: 'p3',
    title: 'Pipeline ELT trung tâm dữ liệu',
    category: 'ETL Pipeline',
    summary: 'Hiện đại hóa kho dữ liệu với dbt + Airflow, loại bỏ 12 spreadsheet thủ công.',
    description:
      'Thiết kế kiến trúc ELT chuẩn hóa 30+ nguồn dữ liệu vào Snowflake. Xây dựng 140+ dbt models với test dữ liệu tự động và tài liệu tự sinh.',
    tags: ['dbt', 'Airflow', 'Snowflake', 'CI/CD'],
    tools: ['dbt', 'Airflow', 'Snowflake', 'GitHub Actions'],
    metrics: [
      { label: 'Models dbt', value: '140+' },
      { label: 'Nguồn tích hợp', value: '30+' },
      { label: 'Data freshness', value: '99.2%' },
    ],
    accent: 'var(--chart-3)',
    period: '2023',
    impact: 'Xóa bỏ hoàn toàn 12 quy trình báo cáo thủ công bằng spreadsheet.',
    caseStudy: {
      role: 'Analytics Engineer',
      duration: '6 tháng',
      team: '3 người (2 analytics engineer, 1 data platform lead)',
      challenge:
        '12 quy trình báo cáo thủ công bằng Excel, mỗi tháng tiêu tốn 80 giờ công và hay xảy ra lỗi đối chiếu số liệu giữa các team.',
      approach: [
        'Migrate warehouse từ PostgreSQL sang Snowflake, thiết kế schema dạng star cho analytics.',
        'Xây dựng 140+ dbt models với 3 tầng staging/intermediate/mart, đầy đủ test & docs.',
        'Thiết lập CI/CD trên GitHub Actions: lint SQL, chạy dbt test, deploy tự động.',
        'Triển khái data freshness monitoring + alert Slack khi pipeline chậm hoặc fail.',
      ],
      outcome:
        'Data freshness đạt 99.2%, loại bỏ hoàn toàn 12 spreadsheet thủ công, độ tin cậy số liệu tăng mạnh — 0 incident số liệu trong 6 tháng gần nhất.',
    },
  },
  {
    id: 'p4',
    title: 'Thử nghiệm A/B tối ưu funnel',
    category: 'A/B Testing',
    summary: 'Chuỗi 18 A/B test tối ưu funnel thanh toán, tăng conversion 14%.',
    description:
      'Thiết kế framework A/B testing với power analysis, theo dõi realtime và phương pháp CUPED để giảm variance. Phối hợp chặt với đội product và design.',
    tags: ['A/B Testing', 'Statistics', 'CUPED', 'Funnel'],
    tools: ['Python', 'BigQuery', 'GrowthBook', 'Looker'],
    metrics: [
      { label: 'Tests đã chạy', value: '18' },
      { label: 'Tăng conversion', value: '+14%' },
      { label: 'Mức ý nghĩa', value: '95%' },
    ],
    accent: 'var(--chart-4)',
    period: '2024',
    impact: 'Đóng góp tăng trưởng doanh thu quý +8.4% so với baseline.',
    caseStudy: {
      role: 'Experimentation Lead',
      duration: '5 tháng',
      team: '4 người (1 analyst, 2 PM, 1 engineer)',
      challenge:
        'Tỷ lệ chuyển đổi thanh toán chững ở mức 3.1%, đội product thử nghiệm theo cảm tính không có phương pháp đo lường chuẩn.',
      approach: [
        'Thiết lập framework A/B test với power analysis trước mỗi experiment để xác định sample size.',
        'Áp dụng phương pháp CUPED giảm variance ~40%, giúp test đạt ý nghĩa thống kê nhanh hơn.',
        'Chạy 18 test chuỗi: UX checkout, payment options, upsell, social proof, urgency cue.',
        'Triển khai dashboard Looker realtime theo dõi p-value, confidence interval, effect size.',
      ],
      outcome:
        'Conversion tăng từ 3.1% → 3.5% (+14%), đóng góp +8.4% doanh thu quý, framework được chuẩn hóa cho toàn product org.',
    },
  },
  {
    id: 'p5',
    title: 'Phân tích RFM & phân khúc khách hàng',
    category: 'BI Dashboard',
    summary: 'Phân khúc 1.2 triệu khách hàng theo RFM, cá nhân hóa chiến dịch marketing.',
    description:
      'Xây dựng mô hình RFM tự động cập nhật hàng tuần. Tích hợp phân khúc vào platform marketing automation để cá nhân hóa thông điệp và ưu đãi.',
    tags: ['RFM', 'Segmentation', 'Marketing', 'Automation'],
    tools: ['SQL', 'Python', 'Tableau', 'Braze'],
    metrics: [
      { label: 'Khách hàng phân khúc', value: '1.2M' },
      { label: 'Tăng mở email', value: '+31%' },
      { label: 'ROI chiến dịch', value: '4.2x' },
    ],
    accent: 'var(--chart-5)',
    period: '2022',
    impact: 'Tăng tỷ lệ chuyển đổi chiến dịch marketing 2.3 lần.',
    caseStudy: {
      role: 'Marketing Analyst',
      duration: '2 tháng',
      team: '2 người (1 analyst, 1 marketing lead)',
      challenge:
        'Chiến dịch marketing "one-size-fits-all" cho 1.2 triệu khách hàng, tỷ lệ mở email thấp (12%), conversion chỉ 1.8%.',
      approach: [
        'Tính điểm R-F-M (Recency, Frequency, Monetary) cho từng khách, chia 11 phân khúc hành vi.',
        'Tự động hóa cập nhật điểm RFM hàng tuần qua dbt model + Snowflake.',
        'Thiết kế thông điệp & ưu đãi riêng cho 5 phân khúc priority: Champions, Loyal, At Risk, New, Lost.',
        'Tích hợp phân khúc vào Braze marketing automation qua API trigger campaign.',
      ],
      outcome:
        'Tỷ lệ mở email tăng từ 12% → 43%, conversion campaign tăng từ 1.8% → 4.1%, ROI chiến dịch đạt 4.2x.',
    },
  },
  {
    id: 'p6',
    title: 'Báo cáo tài chính tự động',
    category: 'ETL Pipeline',
    summary: 'Tự động hóa báo cáo P&L hàng tháng, giảm 40 giờ công/tháng.',
    description:
      'Xây dựng pipeline kéo dữ liệu kế toán + giao dịch, đối chiếu và xuất báo cáo P&L theo từng business unit. Dashboard drill-down cho CFO và các BU head.',
    tags: ['Finance', 'Automation', 'Power BI', 'SQL'],
    tools: ['Power BI', 'SQL Server', 'Python', 'Airflow'],
    metrics: [
      { label: 'Giờ tiết kiệm/tháng', value: '40h' },
      { label: 'Lỗi thủ công giảm', value: '98%' },
      { label: 'BU được phục vụ', value: '7' },
    ],
    accent: 'var(--chart-1)',
    period: '2022',
    impact: 'Giúp CFO đóng sổ nhanh hơn 4 ngày mỗi kỳ.',
    caseStudy: {
      role: 'Finance Analyst',
      duration: '3 tháng',
      team: '3 người (1 analyst, 1 kế toán, 1 engineer)',
      challenge:
        'Báo cáo P&L hàng tháng mất 6 ngày để đối chiếu giữa 7 BU, dùng Excel thủ công, hay sai số và chậm trễ.',
      approach: [
        'Thiết kế pipeline Airflow kéo dữ liệu kế toán + giao dịch + ngân sách vào SQL Server.',
        'Xây dựng logic đối chiếu tự động (3-way match) + cảnh báo chênh lệch > 0.5%.',
        'Phát triển dashboard Power BI drill-down theo BU → product → dòng giao dịch.',
        'Lập lịch export PDF P&L tự động gửi email cho CFO và 7 BU head mỗi ngày 1.',
      ],
      outcome:
        'Giảm 40 giờ công/tháng, lỗi thủ công giảm 98%, CFO đóng sổ nhanh hơn 4 ngày, 7 BU head chủ động xem P&L của mình bất cứ lúc nào.',
    },
  },
]

export type Experience = {
  role: string
  company: string
  period: string
  location: string
  description: string
  achievements: string[]
  stack: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Senior Data Analyst',
    company: 'ShopVn Express',
    period: '2022 — Hiện tại',
    location: 'TP. HCM',
    description:
      'Dẫn dắt phân tích dữ liệu cho mảng marketplace với 5 triệu MAU. Cố vấn 2 analyst junior và xây dựng chuẩn analytics cho toàn team.',
    achievements: [
      'Xây dựng suite dashboard điều hành phục vụ 60+ leader nội bộ',
      'Dẫn dắt dự án A/B testing tăng conversion thanh toán 14%',
      'Giảm 40 giờ công báo cáo/tháng nhờ tự động hóa pipeline',
    ],
    stack: ['BigQuery', 'dbt', 'Power BI', 'Python', 'Airflow'],
  },
  {
    role: 'Data Analyst',
    company: 'PayNow Fintech',
    period: '2020 — 2022',
    location: 'TP. HCM',
    description:
      'Phân tích hành vi giao dịch và rủi ro cho nền tảng thanh toán số. Xây dựng hệ thống cảnh báo gian lận sơ cấp.',
    achievements: [
      'Phát hiện và ngăn chặn 340 giao dịch gian lận/tháng',
      'Thiết kế 25 dashboard tài chính & rủi ro cho ban điều hành',
      'Cải thiện tốc độ query trung bình 73% qua tối ưu SQL',
    ],
    stack: ['Snowflake', 'Tableau', 'Python', 'SQL'],
  },
  {
    role: 'Junior Data Analyst',
    company: 'MediaMetrics Agency',
    period: '2018 — 2020',
    location: 'Hà Nội',
    description:
      'Báo cáo hiệu suất chiến dịch quảng cáo số cho 15+ khách hàng doanh nghiệp. Bắt đầu hành trình chuyên sâu về data visualization.',
    achievements: [
      'Xây dựng template báo cáo tái sử dụng cho 15 khách hàng',
      'Tự học và áp dụng Python vào tự động hóa Excel reporting',
      'Đạt nhân viên xuất sắc quý 4/2019',
    ],
    stack: ['SQL', 'Excel', 'Tableau', 'Python'],
  },
]

export const certifications = [
  { name: 'Google Data Analytics Professional', issuer: 'Google', year: '2023' },
  { name: 'Microsoft Certified: Power BI Data Analyst', issuer: 'Microsoft', year: '2022' },
  { name: 'dbt Analytics Engineering', issuer: 'dbt Labs', year: '2023' },
  { name: 'Advanced SQL & Data Modeling', issuer: 'DataCamp', year: '2021' },
]

// Revenue trend sample data (used in hero & about charts)
export const revenueTrend = [
  { month: 'T1', revenue: 4.2, target: 4.0 },
  { month: 'T2', revenue: 4.5, target: 4.3 },
  { month: 'T3', revenue: 4.8, target: 4.5 },
  { month: 'T4', revenue: 5.1, target: 4.8 },
  { month: 'T5', revenue: 5.5, target: 5.0 },
  { month: 'T6', revenue: 5.9, target: 5.4 },
  { month: 'T7', revenue: 6.4, target: 5.8 },
  { month: 'T8', revenue: 6.8, target: 6.2 },
  { month: 'T9', revenue: 7.3, target: 6.6 },
  { month: 'T10', revenue: 7.9, target: 7.0 },
  { month: 'T11', revenue: 8.4, target: 7.5 },
  { month: 'T12', revenue: 9.1, target: 8.0 },
]

export const channelMix = [
  { name: 'Organic', value: 38, color: 'var(--chart-1)' },
  { name: 'Paid Ads', value: 27, color: 'var(--chart-2)' },
  { name: 'Social', value: 19, color: 'var(--chart-3)' },
  { name: 'Email', value: 10, color: 'var(--chart-4)' },
  { name: 'Referral', value: 6, color: 'var(--chart-5)' },
]

export const weeklyKpi = [
  { day: 'T2', queries: 3200, users: 1200 },
  { day: 'T3', queries: 4100, users: 1500 },
  { day: 'T4', queries: 3800, users: 1400 },
  { day: 'T5', queries: 4600, users: 1700 },
  { day: 'T6', queries: 5200, users: 1900 },
  { day: 'T6', queries: 6100, users: 2200 },
  { day: 'CN', queries: 3400, users: 1300 },
]

// ===== DataViz Showcase datasets =====

// Composed chart: monthly revenue (bar) + margin % (line) + target (dashed line)
export const composedMonthly = [
  { month: 'T1', revenue: 4.2, margin: 18, target: 4.0 },
  { month: 'T2', revenue: 4.5, margin: 20, target: 4.3 },
  { month: 'T3', revenue: 4.8, margin: 22, target: 4.5 },
  { month: 'T4', revenue: 5.1, margin: 21, target: 4.8 },
  { month: 'T5', revenue: 5.5, margin: 24, target: 5.0 },
  { month: 'T6', revenue: 5.9, margin: 26, target: 5.4 },
  { month: 'T7', revenue: 6.4, margin: 25, target: 5.8 },
  { month: 'T8', revenue: 6.8, margin: 28, target: 6.2 },
  { month: 'T9', revenue: 7.3, margin: 30, target: 6.6 },
]

// Scatter: marketing spend vs revenue, sized by ROAS
export const scatterSpend = [
  { spend: 12, revenue: 38, roas: 3.2, campaign: 'Search' },
  { spend: 18, revenue: 64, roas: 3.6, campaign: 'Social' },
  { spend: 8, revenue: 22, roas: 2.8, campaign: 'Display' },
  { spend: 24, revenue: 96, roas: 4.0, campaign: 'Video' },
  { spend: 15, revenue: 51, roas: 3.4, campaign: 'Email' },
  { spend: 30, revenue: 105, roas: 3.5, campaign: 'Affiliate' },
  { spend: 10, revenue: 41, roas: 4.1, campaign: 'Influencer' },
  { spend: 22, revenue: 75, roas: 3.4, campaign: 'Retargeting' },
  { spend: 16, revenue: 58, roas: 3.6, campaign: 'Shopping' },
  { spend: 28, revenue: 88, roas: 3.1, campaign: 'CTV' },
]

// Radial bar: KPI achievement (% to goal) across business units
export const radialKpi = [
  { unit: 'E-commerce', value: 92, fill: 'var(--chart-1)' },
  { unit: 'Marketing', value: 78, fill: 'var(--chart-2)' },
  { unit: 'Finance', value: 85, fill: 'var(--chart-3)' },
  { unit: 'Product', value: 68, fill: 'var(--chart-4)' },
  { unit: 'CS', value: 88, fill: 'var(--chart-5)' },
]

// Heatmap-style: daily activity by hour-of-day intensity (Mon-Sun × hours)
export const heatmapData = [
  // Each row = day, each cell value = activity intensity 0-100
  { day: 'T2', h6: 12, h9: 65, h12: 88, h15: 72, h18: 95, h21: 40, h0: 8 },
  { day: 'T3', h6: 15, h9: 70, h12: 90, h15: 78, h18: 92, h21: 35, h0: 6 },
  { day: 'T4', h6: 10, h9: 68, h12: 85, h15: 74, h18: 98, h21: 45, h0: 10 },
  { day: 'T5', h6: 18, h9: 75, h12: 92, h15: 80, h18: 96, h21: 50, h0: 12 },
  { day: 'T6', h6: 22, h9: 80, h12: 95, h15: 82, h18: 88, h21: 60, h0: 15 },
  { day: 'T7', h6: 30, h9: 85, h12: 98, h15: 90, h18: 78, h21: 70, h0: 20 },
  { day: 'CN', h6: 25, h9: 60, h12: 70, h15: 65, h18: 55, h21: 48, h0: 18 },
]

export type ShowcaseItem = {
  id: string
  type: 'composed' | 'scatter' | 'radial' | 'heatmap'
  title: string
  caption: string
  insight: string
}

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'sv-composed',
    type: 'composed',
    title: 'Doanh thu & Biên lợi nhuận',
    caption: 'Composed chart theo dõi doanh thu (cột), biên lợi nhuận (đường) và mục tiêu (đường nét đứt).',
    insight: 'Biên lợi nhuận tăng từ 18% lên 30% trong 9 tháng — tối ưu chi phí vận hành có hiệu quả.',
  },
  {
    id: 'sv-scatter',
    type: 'scatter',
    title: 'Chi phí vs Doanh thu chiến dịch',
    caption: 'Scatter plot mối quan hệ giữa chi phí marketing và doanh thu, kích thước điểm = ROAS.',
    insight: 'Chiến dịch Video có ROAS cao nhất (4.0x) — nên phân bổ thêm ngân sách.',
  },
  {
    id: 'sv-radial',
    type: 'radial',
    title: 'Tiến độ KPI theo đơn vị',
    caption: 'Radial bar chart hiển thị % hoàn thành mục tiêu của 5 business unit.',
    insight: 'E-commerce dẫn đầu (92%), Product đang tụt hậu (68%) — cần can thiệp.',
  },
  {
    id: 'sv-heatmap',
    type: 'heatmap',
    title: 'Mật độ hoạt động người dùng',
    caption: 'Heatmap cường độ hoạt động theo ngày trong tuần và khung giờ.',
    insight: 'Khung giờ 18h-21h cuối tuần là peak — lịch chạy chiến dịch nên tập trung vào đây.',
  },
]

// ===== Process / Methodology =====

export type ProcessStep = {
  step: string // "01", "02" ...
  icon: string // lucide icon name key
  title: string
  description: string
  accent: string // chart color token
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    icon: 'search',
    title: 'Hiểu vấn đề',
    description:
      'Lắng nghe stakeholder, xác định câu hỏi kinh doanh cốt lõi và định nghĩa metric thành công trước khi viết một dòng SQL.',
    accent: 'var(--chart-1)',
  },
  {
    step: '02',
    icon: 'database',
    title: 'Thu thập & Làm sạch',
    description:
      'Trích xuất dữ liệu từ nhiều nguồn, làm sạch, chuẩn hóa và xây dựng mô hình dữ liệu đáng tin cậy để phân tích.',
    accent: 'var(--chart-2)',
  },
  {
    step: '03',
    icon: 'bar-chart-3',
    title: 'Phân tích & Trực quan hóa',
    description:
      'Khai phá thống kê, phát hiện pattern và trình bày insight qua dashboard/báo cáo thuyết phục, dễ hiểu cho mọi cấp.',
    accent: 'var(--chart-3)',
  },
  {
    step: '04',
    icon: 'rocket',
    title: 'Hành động & Đo lường',
    description:
      'Đề xuất hành động cụ thể, theo dõi tác động bằng metric và lặp lại quy trình dựa trên dữ liệu thực tế.',
    accent: 'var(--chart-4)',
  },
]

// ===== Testimonials =====

export type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  company: string
  initials: string
  accent: string // chart color token (var(--chart-1)..var(--chart-5))
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Anh không chỉ phân tích tốt mà còn biết cách trình bày để ban giám đốc hiểu và hành động. Dashboard của anh thay đổi cách chúng tôi điều hành công ty.',
    name: 'Trần Hoàng',
    role: 'CPO',
    company: 'ShopVn Express',
    initials: 'TH',
    accent: 'var(--chart-1)',
  },
  {
    id: 't2',
    quote:
      'Pipeline dữ liệu mà Minh Anh xây dựng giúp team marketing ra quyết định nhanh gấp 3 lần. ROAS chiến dịch tăng rõ rệt sau khi áp dụng phân khúc RFM.',
    name: 'Lê Mai',
    role: 'Head of Growth',
    company: 'PayNow Fintech',
    initials: 'LM',
    accent: 'var(--chart-2)',
  },
  {
    id: 't3',
    quote:
      'Mô hình dự đoán churn của Minh Anh giúp đội retention chủ động tiếp cận khách hàng trước khi quá muộn. Tiết kiệm cho công ty hàng tỷ đồng mỗi năm.',
    name: 'Phạm Tuấn',
    role: 'COO',
    company: 'ShopVn Express',
    initials: 'PT',
    accent: 'var(--chart-3)',
  },
  {
    id: 't4',
    quote:
      'Làm việc với Minh Anh là trải nghiệm tuyệt vời — chuyên nghiệp, đúng deadline và luôn vượt kỳ vọng về chất lượng phân tích.',
    name: 'Nguyễn Linh',
    role: 'Data Manager',
    company: 'MediaMetrics',
    initials: 'NL',
    accent: 'var(--chart-4)',
  },
]

// ===== Metrics Playground (interactive dashboard) =====

export type PlaygroundPoint = {
  label: string
  value: number
  prev: number
}

export type PlaygroundDataset = {
  id: string
  label: string
  unit: string
  base: number
  volatility: number
  color: string
  seed: number
}

export type PlaygroundRange = {
  id: string
  label: string
  points: number
  labelTemplate: (i: number) => string
}

/**
 * Deterministic linear congruential generator (LCG).
 * Returns a function producing pseudo-random numbers in [0, 1) for a given seed.
 * Used so the playground series is reproducible across SSR & client
 * (no Math.random / Date.now during render → no hydration mismatch).
 */
function lcg(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function roundPlayground(v: number): number {
  if (v >= 1000) return Math.round(v)
  if (v >= 10) return Math.round(v * 10) / 10
  return Math.round(v * 100) / 100
}

/**
 * Generate a deterministic time series combining trend + seasonality + noise.
 * `prev` simulates the comparable previous period (slightly lower baseline,
 * different noise stream) so the comparison overlay is meaningful.
 */
export function generateSeries(
  seed: number,
  points: number,
  base: number,
  volatility: number,
  labelTemplate: (i: number) => string,
): PlaygroundPoint[] {
  const rand = lcg(seed)
  const randPrev = lcg(seed + 99991)
  const out: PlaygroundPoint[] = []
  for (let i = 0; i < points; i++) {
    const t = points > 1 ? i / (points - 1) : 0
    const trend = 1 + t * 0.32
    const seasonal = 1 + Math.sin((i / points) * Math.PI * 2) * 0.08
    const noise = 1 + (rand() - 0.5) * volatility
    const value = base * trend * seasonal * noise

    const prevTrend = 1 + t * 0.24
    const prevSeasonal = 1 + Math.sin((i / points) * Math.PI * 2 + 0.7) * 0.07
    const prevNoise = 1 + (randPrev() - 0.5) * volatility
    const prev = base * 0.86 * prevTrend * prevSeasonal * prevNoise

    out.push({
      label: labelTemplate(i),
      value: roundPlayground(value),
      prev: roundPlayground(prev),
    })
  }
  return out
}

export const playgroundDatasets: PlaygroundDataset[] = [
  {
    id: 'revenue',
    label: 'Doanh thu',
    unit: 'tỷ ₫',
    base: 5.2,
    volatility: 0.18,
    color: 'var(--chart-1)',
    seed: 101,
  },
  {
    id: 'users',
    label: 'Người dùng',
    unit: 'N',
    base: 1840,
    volatility: 0.22,
    color: 'var(--chart-2)',
    seed: 202,
  },
  {
    id: 'conversion',
    label: 'Tỷ lệ chuyển đổi',
    unit: '%',
    base: 3.4,
    volatility: 0.14,
    color: 'var(--chart-3)',
    seed: 303,
  },
]

const weekdayLabels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

export const playgroundRanges: PlaygroundRange[] = [
  {
    id: '7d',
    label: '7 ngày',
    points: 7,
    labelTemplate: (i) => weekdayLabels[i] ?? `D${i + 1}`,
  },
  {
    id: '30d',
    label: '30 ngày',
    points: 15,
    labelTemplate: (i) => `D${i * 2 + 1}`,
  },
  {
    id: '90d',
    label: '90 ngày',
    points: 13,
    labelTemplate: (i) => `W${i + 1}`,
  },
]

/** Format a playground value for display based on the dataset unit. */
export function formatPlaygroundValue(value: number, unit: string): string {
  if (unit === 'tỷ ₫') return `${value.toFixed(1)} tỷ`
  if (unit === '%') return `${value.toFixed(2)}%`
  if (unit === 'N') {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
    return `${Math.round(value)}`
  }
  return `${value.toFixed(1)}`
}

/* ===========================================================
   Changelog — "Có gì mới?" widget data
   Newest entries first (top of array).
   =========================================================== */
export type ChangelogEntry = {
  id: string
  date: string // ISO date, e.g. '2025-06-15'
  version: string // e.g. 'v2.4.0'
  title: string // Vietnamese short title
  description: string // Vietnamese 1-2 sentence description
  type: 'feature' | 'improvement' | 'fix' | 'announcement'
  tag?: string // optional short tag like 'UX', 'Performance', 'New section'
}

export const changelog: ChangelogEntry[] = [
  {
    id: 'cl-2025-06-15-playground',
    date: '2025-06-15',
    version: 'v2.4.0',
    title: 'Thêm Playground tương tác',
    description:
      'Giờ đây bạn có thể tự do tinh chỉnh tham số biểu đồ và xem kết quả thay đổi theo thời gian thực ngay trên trang. Đây là miền thử nghiệm trực quan cho mọi dataset mẫu.',
    type: 'feature',
    tag: 'New section',
  },
  {
    id: 'cl-2025-06-02-lcp',
    date: '2025-06-02',
    version: 'v2.3.2',
    title: 'Tối ưu LCP: lazy-load biểu đồ showcase',
    description:
      'Các biểu đồ nặng ở phần dự án giờ chỉ tải khi người dùng cuộn tới, giúp LCP giảm khoảng 38% và trang mở nhanh hơn rõ rệt trên thiết bị di động.',
    type: 'improvement',
    tag: 'Performance',
  },
  {
    id: 'cl-2025-05-21-resume-pdf',
    date: '2025-05-21',
    version: 'v2.3.0',
    title: 'Resume download A4 PDF auto-print',
    description:
      'Nút tải CV nay xuất file PDF định dạng A4 tối ưu in ấn, tự kẹp khổ giấy và nhúng font tiếng Việt đầy đủ để hiển thị đúng trên mọi máy in.',
    type: 'feature',
    tag: 'CV',
  },
  {
    id: 'cl-2025-05-09-hydration',
    date: '2025-05-09',
    version: 'v2.2.1',
    title: 'Sửa lỗi hydration ở ThemeToggle',
    description:
      'Khắc phục cảnh báo hydration mismatch khi theme được khôi phục từ localStorage ở lần tải đầu tiên, đảm bảo DOM nhất quán giữa server và client.',
    type: 'fix',
    tag: 'Bug',
  },
  {
    id: 'cl-2025-04-27-particles',
    date: '2025-04-27',
    version: 'v2.2.0',
    title: 'AnimatedParticles canvas background ở Hero',
    description:
      'Hero section nay có nền particle động vẽ trên canvas với hiệu ứng nối điểm theo chuột, tự động tắt khi người dùng bật prefers-reduced-motion.',
    type: 'feature',
    tag: 'UX',
  },
  {
    id: 'cl-2025-04-14-cmdk-fuzzy',
    date: '2025-04-14',
    version: 'v2.1.0',
    title: 'Command Palette: fuzzy search + recent items',
    description:
      'Thanh tìm kiếm nhanh hỗ trợ fuzzy matching và ghi nhớ 5 mục gần nhất, rút ngắn thao tác điều hướng xuống chỉ còn một phím tắt Ctrl+K.',
    type: 'improvement',
    tag: 'UX',
  },
  {
    id: 'cl-2025-04-01-glass-reveal',
    date: '2025-04-01',
    version: 'v2.0.0',
    title: 'Áp dụng glassmorphism + scroll-reveal cho toàn bộ section',
    description:
      'Toàn bộ thẻ nội dung chuyển sang hiệu ứng kính mờ thống nhất, kèm animation reveal mượt mà khi cuộn để tăng chiều sâu thị giác cho portfolio.',
    type: 'improvement',
    tag: 'Design',
  },
  {
    id: 'cl-2025-03-18-cv-update',
    date: '2025-03-18',
    version: 'v1.9.0',
    title: 'Cập nhật CV với kinh nghiệm mới nhất',
    description:
      'Đã bổ sung dự án data platform gần nhất và chứng chỉ dbt Analytics Engineering mới nhận trong quý này vào CV trực tuyến.',
    type: 'announcement',
    tag: 'CV',
  },
]
