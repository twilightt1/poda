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
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-40" aria-hidden />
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

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Bio + services */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {profile.bioLong.map((para, i) => (
                <p key={i} className="text-pretty text-base leading-relaxed text-foreground/85 sm:text-lg">
                  {para}
                </p>
              ))}
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Card className="h-full border-border/60 transition-all hover:border-primary/40 hover:shadow-md card-hover-lift">
                    <CardContent className="p-5">
                      <h3 className="flex items-center gap-2 text-base font-semibold">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                          0{i + 1}
                        </span>
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                      <ul className="mt-3 space-y-1.5">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span className="text-foreground/80">{p}</span>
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
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-chart-2/5 p-6"
            >
              <Quote className="absolute right-4 top-4 h-10 w-10 text-primary/10" />
              <p className="relative text-pretty text-base italic text-foreground/90 sm:text-lg">
                “Anh không chỉ phân tích tốt mà còn biết cách trình bày để ban giám đốc hiểu và hành
                động. Dashboard của anh thay đổi cách chúng tôi điều hành công ty.”
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-chart-2 text-xs font-bold text-primary-foreground">
                  TH
                </span>
                <div>
                  <p className="text-sm font-semibold">Trần Hoàng</p>
                  <p className="text-xs text-muted-foreground">CPO, ShopVn Express</p>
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
              <Card className="overflow-hidden border-border/60 border-glow">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between bg-gradient-to-r from-primary/10 to-chart-2/10 px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="h-9 w-9 rounded-full object-cover ring-2 ring-background"
                      />
                      <p className="text-sm font-semibold">Thông tin liên hệ</p>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Mở làm việc
                    </Badge>
                  </div>
                  <ul className="divide-y divide-border/60">
                    {infoItems.map((item) => (
                      <li key={item.label} className="flex items-start gap-3 px-5 py-3.5">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                          <item.icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="block truncate text-sm font-medium hover:text-primary"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium">{item.value}</p>
                          )}
                        </div>
                      </li>
                    ))}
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
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">Cơ cấu kênh phân tích</p>
                      <p className="text-xs text-muted-foreground">Dự án tiêu biểu năm 2024</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="h-28 w-28 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={channelMix}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={28}
                            outerRadius={50}
                            paddingAngle={2}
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
                    <ul className="flex-1 space-y-1.5">
                      {channelMix.map((c) => (
                        <li key={c.name} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 rounded-sm"
                              style={{ backgroundColor: c.color }}
                            />
                            {c.name}
                          </span>
                          <span className="font-medium tabular-nums">{c.value}%</span>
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
                <CardContent className="p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <Award className="h-4 w-4 text-primary" />
                    Chứng chỉ & Học vấn
                  </p>
                  <ul className="mt-3 space-y-3">
                    {certifications.map((c) => (
                      <li key={c.name} className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary/60" />
                        <div className="flex-1">
                          <p className="text-sm font-medium leading-snug">{c.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {c.issuer} · {c.year}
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
