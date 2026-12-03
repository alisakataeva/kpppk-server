export function Schedule() {
  return (
    <div className="schedule py-12">
      <div className="mod-inner mx-auto px-4 max-w-5xl">
        <div className="schedule">
          <iframe
            src="https://docs.google.com/spreadsheets/d/e/2PACX-1vQiOEDEzy9CWdWSF2QZEdRjK9yQKnAQjKSkp10fDjoYI4ZV1CfsDgVWYzYIPJQm8MAvdMWL-n02zx7z/pubhtml?widget=true&amp;headers=false"
            width="1400"
            height="700"
            frameBorder="0"
            className="w-full h-[600px] rounded-lg border-2 border-gray-300 shadow-md"
            title="Расписание занятий"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
