/**
 * Блок "Расписания" и "Телепрограмма".
 * Отображает список телепередач с временем и каналом.
 * @param {Array} programs - массив объектов с данными передач
 * @param {string} programs[].time - время начала передачи
 * @param {string} programs[].title - название передачи
 * @param {string} programs[].channel - название канала
 * @param {string} programs[].link - ссылка на подробности
 */
function ScheduleWidget({ programs }) {
  return (
    <div className="schedule-widget">
      <a href="#" className="widget-title-link"><h3>Расписания</h3></a>
      <a href="#" className="widget-subtitle-link"><h4>Телепрограмма</h4></a>
      <ul>
        {programs.map((program, index) => (
          <li key={index}>
            <span className="time">{program.time}</span>
            <a href={program.link || '#'} className="program-title">{program.title}</a>
            <span className="channel">{program.channel}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ScheduleWidget;