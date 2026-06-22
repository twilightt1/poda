'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import {
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Award,
  CheckCircle2,
  Quote,
} from 'lucide-react'

import { profile, certifications, channelMix } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const infoItems = [
  { icon: MapPin, label: 'Địa điểm', value: profile.location },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Điện thoại', value: profile.phone },
  { icon: GraduationCap, label: 'Học vấn', value: 'Thạc sĩ Kinh tế lượng — ĐH Kinh tế TP.HCM' },
]

const services = [
  {
    title: 'Dashboard & Báo cáo',
    description:
      'Thiết kế dashboard điều hành và báo cáo tự động phục vụ các cấp quản lý, từ tactical đến strategic.',
    points: ['Realtime monitoring', 'Drill-down analytics', 'Tự động gửi báo cáo'],
  },
  {
    title: 'Phân tích chuyên sâu',
    description:
      'Khai phá dữ liệu để trả lời các câu hỏi kinh doanh cốt lõi: ai, vì sao, ở đâu, bao nhiêu.',
    points: ['Phân tích funnel', 'Phân khúc khách hàng', 'Cohort & retention'],
  },
  {
    title: 'Thí nghiệm & Tối ưu',
    description:
      'Thiết kế và phân tích A/B test với phương pháp thống kê chặt chẽ để ra quyết định tự tin.',
    points: ['Power analysis', 'CUPED variance reduction', 'Bayesian testing'],
  },
  {
    title: 'Data Engineering',
    description:
      'Xây dựng pipeline dữ liệu đáng tin cậy với dbt, Airflow và mô hình dữ liệu chuẩn hóa.',
    points: ['ELT pipeline', 'Data modeling', 'Data quality tests'],
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-50" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-dots opacity-30" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Giới thiệu"
          title={
            <>
              Kỹ sư phân tích <span className="text-gradient">với tư duy kinh doanh</span>
            </>
          }
          description="Tôi kết hợp kỹ năng kỹ thuật, tư duy phân tích và khả năng kể chuyện để giúp doanh nghiệp ra quyết định tự tin hơn."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Bio + services */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              {profile.bioLong.map((para, i) => (
                <p
                  key={i}
                  className="text-pretty text-base leading-relaxed text-foreground/85 sm:text-lg"
                >
                  {i === 0 && (
                    <span className="float-left mr-2 mt-1 text-5xl font-bold leading-none text-primary">
                      "
                    </span>
                  )}
                  {para}
                </p>
              ))}
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Card className="group relative h-full overflow-hidden border-border/60 transition-all duration-300 hover:border-primary/50 hover:shadow-xl card-hover-lift glass">
                    <CardContent className="relative p-6">
                      {/* Top accent line that grows on hover */}
                      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary via-chart-2 to-chart-3 transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
                      <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight hover-shimmer-underline">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-sm font-bold text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                          0{i + 1}
                        </span>
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                      <ul className="mt-4 space-y-2">
                        {s.points.map((p) => (
                          <li
                            key={p}
                            className="flex items-start gap-2 text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
                            <span className="font-medium text-foreground/85">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Testimonial */}
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/8 via-card to-chart-2/8 p-7 shadow-lg"
            >
              <Quote className="absolute right-5 top-5 h-12 w-12 text-primary/15" aria-hidden />
              <p className="relative text-pretty text-lg italic leading-relaxed text-foreground/90 sm:text-xl">
                "Anh không chỉ phân tích tốt mà còn biết cách trình bày để ban giám đốc hiểu và hành
                động. Dashboard của anh thay đổi cách chúng tôi điều hành công ty."
              </p>
              <footer className="mt-5 flex items-center gap-3 border-t border-border/40 pt-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-chart-2 text-sm font-bold text-primary-foreground shadow-md">
                  TH
                </span>
                <div>
                  <p className="text-sm font-bold">Trần Hoàng</p>
                  <p className="text-xs text-muted-foreground">CPO, ShopVn Express</p>
                </div>
                <div className="ml-auto flex gap-0.5" aria-hidden>
                  {[0,1,2,3,4].map(i => (
                    <span key={i} className="text-chart-3 text-sm">★</span>
                  ))}
                </div>
              </footer>
            </motion.blockquote>
          </div>

          {/* Right column: info + chart + certifications */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              <Card className="group overflow-hidden border-border/60 border-glow">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between bg-gradient-to-r from-primary/12 to-chart-2/12 px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-background shadow-md transition-transform duration-300 group-hover:scale-105"
                      />
                      <div>
                        <p className="text-sm font-bold leading-tight">Thông tin liên hệ</p>
                        <p className="text-[11px] text-muted-foreground">Phản hồi trong 24h</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="gap-1.5 border-0 bg-primary/15 text-primary">
                      <span className="live-dot !h-1.5 !w-1.5" aria-hidden />
                      Mở làm việc
                    </Badge>
                  </div>
                  <ul className="divide-y divide-border/60">
                    {infoItems.map((item) => {
                      const Wrapper = item.href ? 'a' : 'div'
                      return (
                        <li key={item.label}>
                          <Wrapper
                            {...(item.href ? { href: item.href } : {})}
                            className="group/item flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-accent/40"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                              <item.icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs text-muted-foreground">{item.label}</p>
                              <p className="block truncate text-sm font-semibold text-foreground transition-colors group-hover/item:text-primary">
                                {item.value}
                              </p>
                            </div>
                          </Wrapper>
                        </li>
                      )
                    })}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="border-border/60 glass">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold">Cơ cấu kênh phân tích</p>
                      <p className="text-xs text-muted-foreground">Dự án tiêu biểu năm 2024</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-[10px] font-semibold">5 kênh</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="h-32 w-32 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={channelMix}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={32}
                            outerRadius={56}
                            paddingAngle={3}
                            stroke="none"
                            isAnimationActive
                            animationDuration={1100}
                          >
                            {channelMix.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <ul className="flex-1 space-y-2">
                      {channelMix.map((c) => (
                        <li key={c.name} className="group/legend flex items-center justify-between text-xs transition-colors">
                          <span className="flex items-center gap-2 font-medium">
                            <span
                              className="h-2.5 w-2.5 rounded-sm transition-transform group-hover/legend:scale-125"
                              style={{ backgroundColor: c.color }}
                            />
                            {c.name}
                          </span>
                          <span className="font-bold tabular-nums-tight">{c.value}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-border/60 gradient-border">
                <CardContent className="p-6">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <Award className="h-4 w-4 text-primary" />
                    Chứng chỉ & Học vấn
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {certifications.map((c) => (
                      <li key={c.name} className="group/cert flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/60 transition-transform group-hover/cert:scale-150" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold leading-snug">{c.name}</p>
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground/70">{c.issuer}</span> · {c.year}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
