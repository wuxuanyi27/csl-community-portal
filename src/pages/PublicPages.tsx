import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle, Placeholder } from '../components/ui'
import { brand, sampleResponses } from '../data/demo'
import { useDemo } from '../data/DemoProvider'

function DemoForm({ title, eventTitle, options, back }: { title: string; eventTitle?: string; options: string[]; back: string }) {
  const [submitted, setSubmitted] = useState(false)

  return <>
    <PageTitle title={title}>{eventTitle && <p>{eventTitle}</p>}</PageTitle>
    <Notice>演示表单只接受预设示例。操作不会发送或保存数据。</Notice>
    {submitted ? (
      <section className="card prose-card">
        <div role="status"><h2>模拟提交成功</h2><p>本次操作仅用于体验提交流程。</p></div>
        <Action to={back}>返回{eventTitle ? '活动详情' : '首页'}</Action>
      </section>
    ) : (
      <form className="card prose-card form-stack" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
        {eventTitle && <p>示例联系方式 · demo@example.com</p>}
        <label>{eventTitle ? '希望讨论的问题' : '你想分享什么？'}
          <select required defaultValue="">
            <option value="" disabled>请选择一条示例</option>
            {options.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <button className="button" type="submit">模拟提交</button>
      </form>
    )}
  </>
}

export function RegistrationPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  if (!event) return <MissingPage />

  const back = '/events/' + event.id
  if (event.status === '已结束' || event.mode === '无需报名') {
    return <><PageTitle title="活动报名" /><Notice>{event.status === '已结束' ? '活动已结束。' : '这场活动无需报名。'}</Notice><Action to={back}>返回活动详情</Action></>
  }

  return <DemoForm key={event.id} title="活动报名" eventTitle={event.title} options={sampleResponses.registration} back={back} />
}

export function SubmissionPage() {
  return <DemoForm title="匿名投稿" options={sampleResponses.submission} back="/" />
}

export function ResourcesPage() {
  return <Placeholder title="内容与资源" detail="这里将收录活动回顾、知识分享与推荐资源。暂无正式发布内容。" />
}

export function AboutPage() {
  return <>
    <PageTitle title="关于 CSL"><p>{brand.englishName} · {brand.city}</p></PageTitle>
    <section className="card prose-card"><h2>{brand.name}</h2>
      <p>我们是一个以西雅图华人为主要服务对象的社区。我们通过线下活动、知识分享和开放讨论，探索身体、性、身份、欲望与亲密关系。</p>
      <div className="actions"><Action to="/join">加入我们</Action><Action to="/guidelines" secondary>社区行为准则</Action></div>
    </section>
  </>
}

export function JoinPage() {
  return <><Placeholder title="加入我们" detail="志愿者招募与联系渠道待组织者确认。你可以先浏览活动，了解社区聚会的主题。" /><Action to="/events">浏览活动</Action></>
}

export function GuidelinesPage() {
  return <>
    <PageTitle title="社区行为准则" />
    <Notice>内部讨论草案 · 正式准则待组织者确认。</Notice>
    <section className="card prose-card">
      <h2>如何参与讨论</h2>
      <ul className="guidelines"><li>尊重每个人的边界。</li><li>可以表达，也可以只倾听。</li><li>允许不同观点，给彼此留出表达空间。</li></ul>
    </section>
  </>
}
