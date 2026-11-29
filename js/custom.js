// JavaScript Document

$(window).load(function () {
    "use strict";
    // makes sure the whole site is loaded
    $('#status').fadeOut(); // will first fade out the loading animation
    $('#preloader').delay(350).fadeOut('slow'); // will fade out the white DIV that covers the website.
    $('body').delay(350).css({
        'overflow': 'visible'
    });
})

$(document).ready(function () {
    "use strict";

    // scroll menu
    var sections = $('.section'),
        nav = $('.navbar-fixed-top,footer'),
        nav_height = nav.outerHeight();

    $(window).on('scroll', function () {
        var cur_pos = $(this).scrollTop();

        sections.each(function () {
            var top = $(this).offset().top - nav_height,
                bottom = top + $(this).outerHeight();

            if (cur_pos >= top && cur_pos <= bottom) {
                nav.find('a').removeClass('active');
                sections.removeClass('active');

                $(this).addClass('active');
                nav.find('a[href="#' + $(this).attr('id') + '"]').addClass('active');
            }
        });
    });

    nav.find('a').on('click', function () {
        var $el = $(this),
            id = $el.attr('href');

        $('html, body').animate({
            scrollTop: $(id).offset().top - nav_height + 2
        }, 600);

        return false;
    });


    // Menu opacity
    if ($(window).scrollTop() > 80) {
        $(".navbar-fixed-top").addClass("bg-nav");
    } else {
        $(".navbar-fixed-top").removeClass("bg-nav");
    }
    $(window).scroll(function () {
        if ($(window).scrollTop() > 80) {
            $(".navbar-fixed-top").addClass("bg-nav");
        } else {
            $(".navbar-fixed-top").removeClass("bg-nav");
        }
    });

    // Parallax
    var parallax = function () {
        $(window).stellar();
    };

    $(function () {
        parallax();
    });

    // AOS
    AOS.init({
        duration: 1200,
        once: true,
        disable: 'mobile'
    });

    //  isotope
    $('#projects').waitForImages(function () {
        var $container = $('.portfolio_container');
        $container.isotope({
            filter: '*',
        });

        $('.portfolio_filter a').click(function () {
            $('.portfolio_filter .active').removeClass('active');
            $(this).addClass('active');

            var selector = $(this).attr('data-filter');
            $container.isotope({
                filter: selector,
                animationOptions: {
                    duration: 500,
                    animationEngine: "jquery"
                }
            });
            return false;
        });

    });

    //animatedModal
    $("#demo01,#demo02,#demo03,#demo04,#demo05,#demo06,#demo07,#demo08,#demo09").animatedModal();

});

const translations = {
    en: {
        title_text: "Resume",
        about_text: "About",
        experience_text: "Experience",
        education_text: "Education",
        accomplishments_text: "Accomplishments",
        skills_text: "Skills",
        contact_text: "Contact",
        about_text_h1: "About me",
        about_text_p: "Senior Fullstack Developer with 7 years of experience in Java (8–25), Spring Boot, Hibernate, and Angular 22. Driven by clean code, thorough testing, and continuous learning—now also integrating agentic AI workflows into daily development. I take ownership, think outside the box, and bring teams together to deliver the bigger picture.",
        experience_text_h1: "Experience",
        experience_text_sopra_date: "February 2026 - now",
        experience_text_sopra_role: "Senior Fullstack Developer — Java, Angular, Agentic AI",
        experience_text_sopra_li_1: "Developing and supporting the My Health platform with a fullstack focus on Java (21 → 25), Angular, and agentic-driven AI workflows.",
        experience_text_sopra_li_2: "Taking on senior responsibilities including Java code reviews and mentoring junior developers.",
        experience_text_sopra_li_3: "Led the build system migration from Maven to Gradle and upgraded the codebase from Java 21 to Java 25.",
        experience_text_sopra_li_4: "Executed a GitHub repository migration across accounts and collaborated with a junior developer on setting up an agentic AI workflow.",
        experience_text_personal_date_1: "March 2024 - January 2026",
        experience_text_h3_1: "Family Sabbatical",
        experience_text_personal_li_1: "Career break to care for family while keeping Java and Angular skills sharp through personal projects.",
        experience_text_acerta_date_1: "January 2020 - March 2024",
        experience_text_acerta_li_1: "Developed and maintained the Acerta website and internal backend services using Java (Spring Boot, Hibernate, SQL) in an agile team.",
        experience_text_acerta_li_2: "Served as sole Java developer in a smaller team, owning XML data generation, export processes, and validation mechanisms.",
        experience_text_acerta_li_3: "Resolved critical production issues and led technical meetings with managers and clients.",
        experience_text_acerta_li_4: "Refactored legacy codebases following Clean Code and SOLID principles, supported by thorough testing and knowledge sharing.",
        experience_text_volvo_date: "February 2018 - December 2019",
        experience_text_volvo_li_1: "Collaborated with international teams to develop and maintain software applications.",
        experience_text_volvo_li_2: "Developed and maintained code used by factory workers, ensuring usability and efficiency.",
        experience_text_volvo_li_3: "Initiated and implemented testing processes to enhance software reliability.",
        experience_text_volvo_li_4: "Solely managed a project, refactoring legacy code with Clean Code principles.",
        education_text_h1: "Education",
        education_text_scrum_date: "Professional Training",
        education_text_scrum_h3: "Scrum Training",
        education_text_scrum_li_1: "Agile principles, Scrum ceremonies, and iterative team delivery.",
        education_text_dc_date: "Professional Training",
        education_text_dc_h3: "Difficult Conversations",
        education_text_dc_li_1: "Constructive communication, feedback, and stakeholder alignment.",
        education_text_date: "January 2016 - April 2017",
        education_text_h3: "Intec Brussels",
        education_text_li_1: "Education of a year and a half, into one year.",
        education_text_li_2: "Top 5 out of 200 applicants.",
        accomplishments_text_h1: "Accomplishments",
        accomplishments_text_date_ai: "In Progress (WIP)",
        accomplishments_text_h3_ai: "AI Certification",
        accomplishments_text_li_ai: "Currently working towards formal AI certification.",
        accomplishments_text_date_1: "May 2018",
        accomplishments_text_li_1: "Passing score of 82%.",
        skills_text_h1: "Skills",
        skills_text_h3_1: "Programming Languages & Frameworks",
        skills_text_h4_1_1: "Advanced",
        skills_text_h4_1_2: "Advanced",
        skills_text_h4_2_1: "Skilled",
        skills_text_h4_2_2: "Skilled",
        skills_text_h4_2_3: "Skilled",
        skills_text_h4_2_4: "Skilled",
        skills_text_h4_3_1: "Competent",
        skills_text_h4_3_2: "Competent",
        skills_text_h4_4_1: "Novice",
        skills_text_h4_4_2: "Novice",
        skills_text_h4_5_1: "Basic Knowledge",
        skills_text_h4_5_2: "Basic Knowledge",
        skills_text_h3_2: "Tools & Platforms",
        skills_text_h3_3: "Testing & Quality",
        contact_text_h1: "Contact me",
        contact_text_h3_1: "Mobile Number",
        contact_text_h3_2: "Social Network",
    },
    nl: {
        title_text: "CV",
        about_text: "Over mij",
        experience_text: "Ervaring",
        education_text: "Opleidingen",
        accomplishments_text: "Prestaties",
        skills_text: "Vaardigheden",
        contact_text: "Contact",
        about_text_h1: "Over mij",
        about_text_p: "Senior Fullstack Developer met 7 jaar ervaring in Java (8–25), Spring Boot, Hibernate en Angular 22. Gedreven door clean code, grondig testen en continu bijleren, met een sterke focus op agentic AI-workflows. Ik neem eigenaarschap, denk out-of-the-box en breng teams samen om het grotere geheel te realiseren.",
        experience_text_h1: "Ervaring",
        experience_text_sopra_date: "Februari 2026 - nu",
        experience_text_sopra_role: "Senior Fullstack Developer — Java, Angular, Agentic AI",
        experience_text_sopra_li_1: "Ontwikkelen en ondersteunen van het My Health-platform met een fullstack focus op Java (21 → 25), Angular en agentic-driven AI-workflows.",
        experience_text_sopra_li_2: "Opnemen van senior verantwoordelijkheden, waaronder Java code reviews en het begeleiden van junior developers.",
        experience_text_sopra_li_3: "Leidde de migratie van het build-systeem van Maven naar Gradle en de upgrade van Java 21 naar Java 25.",
        experience_text_sopra_li_4: "Voerde een GitHub-repositorymigratie uit tussen accounts en werkte samen met een junior developer aan het opzetten van een agentic AI-workflow.",
        experience_text_personal_date_1: "Maart 2024 - Januari 2026",
        experience_text_h3_1: "Familiaal Sabbatical",
        experience_text_personal_li_1: "Loopbaanonderbreking om voor mijn gezin te zorgen, terwijl ik mijn Java- en Angular-kennis scherp hield via persoonlijke projecten.",
        experience_text_acerta_date_1: "Januari 2020 - Maart 2024",
        experience_text_acerta_li_1: "Ontwikkelde en onderhield de Acerta-website en interne backendservices in Java (Spring Boot, Hibernate, SQL) binnen een agile team.",
        experience_text_acerta_li_2: "Enige Java-ontwikkelaar binnen een kleiner team, verantwoordelijk voor XML-datageneratie, exportprocessen en validatiemechanismen.",
        experience_text_acerta_li_3: "Loste kritieke productieproblemen op en leidde technische vergaderingen met managers en klanten.",
        experience_text_acerta_li_4: "Refactorings uitgevoerd op legacy code volgens Clean Code en SOLID, ondersteund door grondig testen en kennisdeling.",
        experience_text_volvo_date: "Februari 2018 - December 2019",
        experience_text_volvo_li_1: "Samengewerkt met internationale teams om softwaretoepassingen te ontwikkelen en te onderhouden.",
        experience_text_volvo_li_2: "Code ontwikkeld en onderhouden die door fabrieksarbeiders wordt gebruikt, waarbij bruikbaarheid en efficiëntie zijn gewaarborgd.",
        experience_text_volvo_li_3: "Testprocessen geïnitieerd en geïmplementeerd om de betrouwbaarheid van software te verbeteren.",
        experience_text_volvo_li_4: "Alleen verantwoordelijk geweest voor een project waarbij legacy code werd geherstructureerd volgens Clean Code-principes.",
        education_text_h1: "Opleidingen",
        education_text_scrum_date: "Professionele Opleiding",
        education_text_scrum_h3: "Opleiding Scrum",
        education_text_scrum_li_1: "Agile-principes, Scrum-ceremonies en iteratieve teamlevering.",
        education_text_dc_date: "Professionele Opleiding",
        education_text_dc_h3: "Difficult Conversations",
        education_text_dc_li_1: "Constructieve communicatie, feedback en stakeholderalignment.",
        education_text_date: "Januari 2016 - April 2017",
        education_text_h3: "Intec Brussel",
        education_text_li_1: "Opleiding van een jaar en een half, in een jaar.",
        education_text_li_2: "Top 5 van de 200 sollicitanten.",
        accomplishments_text_h1: "Prestaties",
        accomplishments_text_date_ai: "Lopend (WIP)",
        accomplishments_text_h3_ai: "AI-Certificaat",
        accomplishments_text_li_ai: "Momenteel bezig met het behalen van een officieel AI-certificaat.",
        accomplishments_text_date_1: "Mei 2018",
        accomplishments_text_li_1: "Geslaagd met een score van 82%.",
        skills_text_h1: "Vaardigheden",
        skills_text_h3_1: "Programmeertalen & Frameworks",
        skills_text_h4_1_1: "Gevorderd",
        skills_text_h4_1_2: "Gevorderd",
        skills_text_h4_2_1: "Bekwaam",
        skills_text_h4_2_2: "Bekwaam",
        skills_text_h4_2_3: "Bekwaam",
        skills_text_h4_2_4: "Bekwaam",
        skills_text_h4_3_1: "Competent",
        skills_text_h4_3_2: "Competent",
        skills_text_h4_4_1: "Beginner",
        skills_text_h4_4_2: "Beginner",
        skills_text_h4_5_1: "Basiskennis",
        skills_text_h4_5_2: "Basiskennis",
        skills_text_h3_2: "Tools & Platformen",
        skills_text_h3_3: "Testen & Kwaliteit",
        contact_text_h1: "Contacteer mij",
        contact_text_h3_1: "Mobiel Nummer",
        contact_text_h3_2: "Social Media",
    }
};

function changeLanguage() {
    const selectedLang = document.getElementById('languageSwitcher').value;
    const dict = translations[selectedLang];
    Object.keys(dict).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) {
            el.innerText = dict[id];
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize default language
    const langSwitcher = document.getElementById('languageSwitcher');
    langSwitcher.value = 'en'; // Default language
    changeLanguage();

    // Add event listener for language change
    langSwitcher.addEventListener('change', changeLanguage);
});
