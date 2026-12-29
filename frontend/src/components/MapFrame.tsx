export default function MapFrame({ className = '' }: { className?: string }) {
  return (
    <div className={'bg-sand ' + className}>
      <iframe title="Map showing Calm Rest in Midigama" loading="lazy" allowFullScreen className="h-full w-full border-0" referrerPolicy="strict-origin-when-cross-origin"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.2338415574786!2d80.39489967498828!3d5.962492394022205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae114e826db1595%3A0x7689ea709c4b1cf2!2sCalm%20Rest!5e0!3m2!1sen!2slk!4v1758386795272!5m2!1sen!2slk" />
    </div>
  );
}
