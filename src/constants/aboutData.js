

import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaPhp, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaVuejs, FaUsers, FaLightbulb, FaClock, FaHandsHelping, FaRocket } from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiCplusplus, SiAdobeillustrator, SiAdobephotoshop, SiAdobexd, SiFigma, SiAdobeindesign } from "react-icons/si";
import { CONTACT_INFO } from './socials';

export const personalInfo = [
    { label: 'First Name', value: 'Ali' },
    { label: 'Last Name', value: 'Ikram' },
    { label: 'Age', value: '22 Years' },
    { label: 'Nationality', value: 'Pakistani' },
    { label: 'Freelance', value: 'Available', isGreen: true },
    { label: 'Address', value: 'Pakistan' },
    { label: 'Phone', value: CONTACT_INFO.PHONE },
    { label: 'Email', value: CONTACT_INFO.EMAIL },
    { label: 'Languages', value: 'Urdu, English' },
];

export const stats = [
    { number: "03", suffix: "+", text: "Years Experience" },
    { number: "15", suffix: "+", text: "Projects Completed" },
    { number: "10", suffix: "+", text: "Technologies" },
    { number: "24", suffix: "/7", text: "Available for Work" }
];

export const skills = [
    // Development Skills
    { label: "HTML5", value: 95, icon: FaHtml5, color: "#E34F26" },
    { label: "CSS3", value: 90, icon: FaCss3Alt, color: "#1572B6" },
    { label: "JavaScript", value: 85, icon: FaJs, color: "#F7DF1E" },
    { label: "Bootstrap", value: 90, icon: FaBootstrap, color: "#7952B3" },
    { label: "Tailwind", value: 95, icon: SiTailwindcss, color: "#06B6D4" },
    { label: "PHP", value: 80, icon: FaPhp, color: "#777BB4" },
    { label: "MySQL", value: 85, icon: SiMysql, color: "#4479A1" },
    { label: "React", value: 90, icon: FaReact, color: "#61DAFB" },
    { label: "Node.js", value: 80, icon: FaNodeJs, color: "#339933" },
    { label: "Express", value: 75, icon: SiExpress, color: "#808080" },
    { label: "Mongodb", value: 75, icon: SiMongodb, color: "#47A248" },
    { label: "Vue.js", value: 70, icon: FaVuejs, color: "#4FC08D" },
    { label: "C++", value: 80, icon: SiCplusplus, color: "#00599C" },
    { label: "Git", value: 85, icon: FaGitAlt, color: "#F05032" },
    { label: "GitHub", value: 90, icon: FaGithub, color: "#FFFFFF" },
    
    // Design Skills
    { label: "Illustrator", value: 85, icon: SiAdobeillustrator, color: "#FF9A00" },
    { label: "Photoshop", value: 80, icon: SiAdobephotoshop, color: "#31A8FF" },
    { label: "InDesign", value: 75, icon: SiAdobeindesign, color: "#FF3366" },
    { label: "Adobe XD", value: 85, icon: SiAdobexd, color: "#FF61F6" },
    { label: "Figma", value: 90, icon: SiFigma, color: "#F24E1E" },

    // Soft Skills
    { label: "Teamwork", value: 95, icon: FaUsers, color: "#4A90E2" },
    { label: "Problem Solving", value: 90, icon: FaLightbulb, color: "#F5A623" },
    { label: "Time Management", value: 85, icon: FaClock, color: "#7ED321" },
    { label: "Adaptability", value: 90, icon: FaHandsHelping, color: "#BD10E0" },
    { label: "Communication", value: 95, icon: FaRocket, color: "#D0021B" },
];

export const experience = [
    {
        time: "2021 - Present",
        title: "Full Stack Developer",
        subtitle: "Freelance",
        description: "Specializing in modern web applications and user interfaces using MERN Stack, PHP, and modern frontend frameworks."
    },
    {
        time: "2020 - 2021",
        title: "Web Developer",
        subtitle: "Self Employed",
        description: "Built various local projects and interactive dashboards for small businesses."
    }
];

export const education = [
    {
        time: "2020 - 2024",
        title: "Bachelor of Computer Science",
        subtitle: "University",
        description: "Focused on Software Engineering, Data Structures, and Web Technologies."
    }
];

