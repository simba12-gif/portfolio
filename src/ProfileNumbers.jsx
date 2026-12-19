import { NUMBERS } from './data'

export default function ProfileNumbers({ profiles }) {
  return <div>{NUMBERS.map(n => {
    const stats = profiles[n.provider]
    const value = stats?.repos ?? stats?.solved ?? n.value
    const note = stats?.solved != null
      ? stats.easy + ' easy · ' + stats.medium + ' medium · ' + stats.hard + ' hard'
      : n.note
    const checked = stats?.checkedAt ? new Date(stats.checkedAt).toLocaleString() : n.verified
    return <div key={n.label} title={checked && 'Last verified ' + checked}>
      <span>{value}</span>{n.label}<small>{note}</small>
    </div>
  })}</div>
}
