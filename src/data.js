const img = (f) => `/assets/images/${f}`;

export const LOGO = '/assets/images/logo.png';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact Us' },
];

export const QUICK_CARDS = [
  { icon: 'fa-desktop', title: 'Computer Repair', text: 'Expert diagnostics and hardware fixes for all PC brands.' },
  { icon: 'fa-laptop-medical', title: 'Laptop Repair', text: 'Quick turnarounds on screen, battery, and motherboard repairs.' },
  { icon: 'fa-server', title: 'Server Support', text: 'Reliable maintenance and monitoring to keep your business online.' },
  { icon: 'fa-network-wired', title: 'Network Solutions', text: 'Robust infrastructure setup and security enhancements.' },
];

export const FEATURES = [
  { icon: 'fa-shield-halved', title: 'Safe & Secure', text: 'Our expert team utilizes cutting-edge tech to identify and neutralize vulnerabilities before they escalate.' },
  { icon: 'fa-headset', title: '24×7 Support', text: 'Always available to troubleshoot, resolve issues, and provide guidance — any time, any day.' },
  { icon: 'fa-tags', title: 'Low Cost', text: 'Cost-effective Infotech solutions designed to deliver exceptional ROI without breaking your budget.' },
  { icon: 'fa-user-tie', title: 'Expert Staff', text: 'Highly trained professionals with years of real-world industry experience at your service.' },
];

export const STEPS = [
  { n: '01', title: 'Contact Us', text: 'Reach out via call, email, or our form' },
  { n: '02', title: 'Diagnostics', text: 'We assess and identify the issue fast' },
  { n: '03', title: 'Fast Fix', text: 'Our experts implement the right solution' },
  { n: '04', title: 'Quick Return', text: 'Your system is back and running smoothly' },
];

export const HOME_SERVICES = [
  { id: 'hardware', img: 'premium_hardware_support_1771261379475.png', alt: 'Hardware Support', badge: 'Hardware', title: 'Hardware Support', text: 'Comprehensive solutions for all bulk hardware needs — diagnostics, repair, and upgrades.' },
  { id: 'network', img: 'premium_network_ops_1771261447942.png', alt: 'Network Operations', badge: 'Network', title: 'Network Operations', text: 'Design, implement, and manage robust network infrastructures for seamless connectivity.' },
  { id: 'server', img: 'premium_server_ops_1771261431502.png', alt: 'Server Operations', badge: 'Server', title: 'Server Operations', text: 'Reliable server management, installation, and 24/7 monitoring for business continuity.' },
  { id: 'fullstack', img: 'premium_full_stack_1771261463963.png', alt: 'Full Stack Dev', badge: 'Development', title: 'Full Stack Dev', text: 'Convert ideas to reality with custom scalable web and mobile software development.' },
  { id: 'security', img: 'premium_security_ops_1771261296536.png', alt: 'Security Operations', badge: 'Security', title: 'Security Ops', text: 'Elite cybersecurity to protect your valuable data against evolving threats and ensure compliance.' },
  { id: 'remote', img: 'premium_remote_support_1771261396373.png', alt: 'Remote Support', badge: 'Remote', title: 'Remote Support', text: 'Immediate assistance with our secure remote troubleshooting solutions — anytime.' },
].map((s) => ({ ...s, img: img(s.img) }));

export const MINI_CARDS = [
  { icon: 'fa-shield-halved', title: 'Safe & Secure', text: 'Cutting-edge security protecting your entire environment' },
  { icon: 'fa-headset', title: '24×7 Support', text: 'Always available to troubleshoot and guide your team' },
  { icon: 'fa-tags', title: 'Low Cost Solutions', text: 'Exceptional ROI without compromising on quality' },
  { icon: 'fa-user-tie', title: 'Expert Staff', text: 'Certified professionals with real-world IT expertise' },
];

export const SERVICE_DETAILS = [
  { id: 'hardware', img: 'premium_hardware_support_1771261379475.png', alt: 'Hardware Support', tag: 'Hardware', icon: 'fa-microchip', title: 'Hardware Support', text: 'We provide comprehensive hardware diagnostics, repair, and upgrade services for desktops, laptops, and servers. Our certified technicians ensure your physical infrastructure operates at peak performance, minimizing downtime and extending the lifecycle of your assets.', skills: ['Component Repairs', 'System Upgrades', 'Preventive Maintenance', 'Asset Management'] },
  { id: 'remote', img: 'premium_remote_support_1771261396373.png', alt: 'Remote Support', tag: 'Remote', icon: 'fa-satellite-dish', title: 'Remote Support', text: 'Experience immediate assistance with our secure remote support solutions. We resolve software issues, configuration errors, and user queries instantly without the need for an on-site visit, saving you time and money while keeping your workforce productive.', skills: ['Instant Troubleshooting', 'Software Installation', 'Email Configuration', 'Virus Removal'] },
  { id: 'server', img: 'premium_server_ops_1771261431502.png', alt: 'Server Operations', tag: 'Server', icon: 'fa-server', title: 'Server Operations', text: 'Our server management services cover everything from installation and configuration to 24/7 monitoring and maintenance. We ensure your data is secure, backed up, and accessible whenever you need it, guaranteeing business continuity.', skills: ['Server Administration', 'Data Backup & Recovery', 'Performance Tuning', 'Virtualization'] },
  { id: 'network', img: 'premium_network_ops_1771261447942.png', alt: 'Network Operations', tag: 'Network', icon: 'fa-network-wired', title: 'Network Operations', text: 'We design, implement, and manage robust network infrastructures. From firewalls and routers to Wi-Fi optimization, we ensure seamless connectivity and security for your business operations, enabling smooth data flow and communication.', skills: ['Network Design', 'Firewall Management', 'VPN Solutions', 'Traffic Analysis'] },
  { id: 'fullstack', img: 'premium_full_stack_1771261463963.png', alt: 'Full Stack Development', tag: 'Development', icon: 'fa-code', title: 'Full Stack Development', text: 'Transform your ideas into reality with our end-to-end software development services. We build scalable, responsive web and mobile applications using the latest technologies like React, Node.js, and Python, tailored to your specific business needs.', skills: ['Custom Web Apps', 'Mobile App Development', 'API Integration', 'UI/UX Design'] },
  { id: 'security', img: 'premium_security_ops_1771261296536.png', alt: 'Security Operations', tag: 'Security', icon: 'fa-shield-halved', title: 'Security Operations', text: 'Protecting your digital assets with our advanced cybersecurity services. We offer threat assessment, penetration testing, and real-time monitoring to safeguard your business against evolving cyber threats and ensure compliance with industry standards.', skills: ['Vulnerability Assessment', 'Penetration Testing', 'Security Audits', 'Incident Response'] },
].map((s) => ({ ...s, img: img(s.img) }));

export const FAQS = [
  { q: 'What IT services do you offer?', a: 'We offer a comprehensive range of IT services including Hardware Support, Remote Support, Server Operations, Network Operations, Full Stack Development, and Security Operations. We act as your complete IT department — whether on-site or remote.' },
  { q: 'How fast is your response time for support?', a: 'We pride ourselves on our 24×7 Support. For critical issues, we respond immediately. For standard queries, we aim to respond within the hour. Our Remote Support service allows us to start troubleshooting instantly, without any on-site delay.' },
  { q: 'Do you provide on-site support?', a: 'Yes, for hardware repairs and complex infrastructure issues that cannot be resolved remotely, we deploy our certified technicians to your location to ensure your systems are back up and running smoothly and efficiently.' },
  { q: 'Can you help with custom software development?', a: 'Absolutely. Our Full Stack Development team specializes in building custom web and mobile applications tailored to your specific business requirements using modern technologies like React, Node.js, and Python.' },
  { q: 'How do you ensure data security?', a: 'Security is our top priority. Our Security Operations include 24/7 monitoring, threat detection, regular vulnerability assessments, and strict compliance with industry standards to keep your data safe and your business protected.' },
  { q: 'What areas do you serve?', a: 'We are headquartered in Coimbatore, Tamil Nadu, and provide on-site support to the local and surrounding regions. Our remote support services, however, cover clients across all of India, allowing us to assist businesses nationwide.' },
  { q: 'How do I get started or request a quote?', a: 'CONTACT_RICH' },
];

export const STATS = [
  { target: 2500, suffix: '+', label: 'Happy Clients' },
  { target: 3200, suffix: '+', label: 'Finished Projects' },
  { target: 15, suffix: '+', label: 'Years Experience' },
  { target: 8640, suffix: ' hrs', label: 'Support Time' },
];

const logo = (f) => `/assets/images/clients/${f}`;

export const CLIENTS = [
  { name: 'MRPL', img: logo('mrpl.png') },
  { name: 'LG Multispeciality Medical Centre', img: logo('lg-hospital.png') },
  { name: 'Anudip Foundation', img: logo('anudip.png') },
  { name: 'Periyasamy Industries', img: logo('periyasamy.png') },
];
