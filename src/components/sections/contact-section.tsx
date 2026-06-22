'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  Linkedin,
  Github,
  Twitter,
  Clock,
  MessageSquare,
} from 'lucide-react'

import { profile } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Magnetic } from '@/components/site/magnetic'
import { toast } from 'sonner'

const schema = z.object({
  name: z.string().min(2, 'Tên phải có ít nhất 2 ký tự').max(80),
  email: z.string().email('Email không hợp lệ'),
  company: z.string().max(120).optional(),
  subject: z.string().min(3, 'Chủ đề quá ngắn').max(150),
  message: z.string().min(10, 'Nội dung phải có ít nhất 10 ký tự').max(3000),
  budget: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const budgets = ['< 20 triệu', '20 — 100 triệu', '100 — 500 triệu', '> 500 triệu', 'Trao đổi thêm']

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Điện thoại', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Địa điểm', value: profile.location },
  { icon: Clock, label: 'Giờ phản hồi', value: 'Trong vòng 24 giờ làm việc' },
]

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: profile.social.linkedin },
  { icon: Github, label: 'GitHub', href: profile.social.github },
  { icon: Twitter, label: 'Twitter', href: profile.social.twitter },
]

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', company: '', subject: '', message: '', budget: '' },
  })

  const [done, setDone] = React.useState(false)

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        const msg =
          (data && data.message) ||
          (data?.errors && Object.values(data.errors)[0]?.[0]) ||
          'Gửi không thành công. Vui lòng thử lại.'
        toast.error(msg)
        return
      }
      toast.success(data.message || 'Tin nhắn đã được gửi!')
      setDone(true)
      reset()
      setTimeout(() => setDone(false), 6000)
    } catch {
      toast.error('Lỗi mạng. Vui lòng kiểm tra kết nối và thử lại.')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 py-20 sm:py-24">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_100%,oklch(0.55_0.13_162/0.12),transparent)]"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-dots opacity-40" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Liên hệ"
          title={
            <>
              Cùng nhau <span className="text-gradient">khám phá dữ liệu</span>
            </>
          }
          description="Có một dự án phân tích dữ liệu, vị trí tuyển dụng, hay chỉ muốn trao đổi ý tưởng? Hãy để lại lời nhắn."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Card className="overflow-hidden border-border/60 gradient-border">
              <CardContent className="bg-gradient-to-br from-primary/10 via-card to-chart-2/10 p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="h-14 w-14 rounded-2xl object-cover ring-2 ring-background shadow-md"
                  />
                  <div>
                    <p className="text-base font-semibold">{profile.name}</p>
                    <p className="text-sm text-muted-foreground">{profile.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                  {profile.availability}. Hãy cho tôi biết bạn đang đối mặt với thử thách dữ liệu nào
                  — tôi sẽ phản hồi với tư vấn ban đầu.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 glass">
              <CardContent className="p-5">
                <ul className="space-y-3.5">
                  {channels.map((c) => (
                    <li key={c.label} className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                        <c.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{c.label}</p>
                        {c.href ? (
                          <a
                            href={c.href}
                            className="block truncate text-sm font-medium hover:text-primary"
                          >
                            {c.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium">{c.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2 border-t border-border/60 pt-4">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 glass">
              <CardContent className="p-5">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  Tôi có thể giúp gì?
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
                  {[
                    'Xây dựng dashboard',
                    'Phân tích & insight',
                    'Pipeline dữ liệu',
                    'A/B testing',
                    'Phân khúc khách hàng',
                    'Tư vấn analytics',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-border/60 shadow-sm border-glow">
              <CardContent className="p-6 sm:p-7">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Họ và tên" error={errors.name?.message} required>
                      <Input
                        placeholder="Nguyễn Văn A"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        {...register('name')}
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message} required>
                      <Input
                        type="email"
                        placeholder="ten@congty.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        {...register('email')}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Công ty (tùy chọn)" error={errors.company?.message}>
                      <Input
                        placeholder="Tên công ty"
                        autoComplete="organization"
                        {...register('company')}
                      />
                    </Field>
                    <Field label="Ngân sách dự kiến" error={errors.budget?.message}>
                      <select
                        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        {...register('budget')}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Chọn khoảng ngân sách
                        </option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Chủ đề" error={errors.subject?.message} required>
                    <Input
                      placeholder="VD: Cần xây dựng dashboard doanh thu"
                      {...register('subject')}
                      aria-invalid={!!errors.subject}
                    />
                  </Field>

                  <Field label="Nội dung" error={errors.message?.message} required>
                    <Textarea
                      placeholder="Mô tả ngắn gọn về dự án, mục tiêu và thời gian kỳ vọng..."
                      rows={5}
                      {...register('message')}
                      aria-invalid={!!errors.message}
                    />
                  </Field>

                  <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="live-dot" aria-hidden />
                      Bằng việc gửi, bạn đồng ý tôi có thể liên hệ lại qua email.
                    </p>
                    <Magnetic strength={0.25}>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="sm:min-w-[180px] hover-soft-ring shadow-glow-lg"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Đang gửi...
                          </>
                        ) : done ? (
                          <>
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Đã gửi!
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Gửi tin nhắn
                          </>
                        )}
                      </Button>
                    </Magnetic>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
