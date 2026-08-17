import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import Service from '@/app/Components/Service';
import React from 'react';

const headingData = {
    title: 'Service',
  };
  
  const serviceData = {
    subtitle: 'OUR BEST SERVICE',
    title: 'High-Quality Services This Doctor',
    description:
      'We are privileged to work with hundreds of future-thinking medial,<br> including many of the world’s top hardware, software, and<br> brands, feel safe and comfortable in establishing.',
    services: [
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_1.png',
        index: '01',
        title: 'Respiratory',
        subtitle: 'Asthma, Cold & Flu, Hayfever, Covid-19, Sinuses or Middle ear',
        link: '/service',
      },
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_2.png',
        index: '02',
        title: 'Skin',
        subtitle: 'Skin Infection, Rash, Acne or Minor Burns, Abdominal Pain ',
        link: '/service',
      },
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_3.png',
        index: '03',
        title: 'Gut',
        subtitle: 'Diarrhoea, Vomiting, Constipation, Abdominal Pain ',
        link: '/service',
      },
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_4.png',
        index: '04',
        title: 'Musculoskeletal',
        subtitle: 'Neck Pain, Back Pain, Shoulder Pain or Ankle Injuries',
        link: '/service',
      },
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_5.png',
        index: '05',
        title: 'Womens Health',
        subtitle: 'Emergency Contraception, Urinary Tract Infection, STDs',
        link: '/service',
      },
      {
        backgroundImage: '/',
        iconUrl: '/assets/img/icons/service_icon_6.png',
        index: '06',
        title: 'Men Health',
        subtitle: 'Sexual Dysfunction, Sexually Transmitted Diseases',
        link: '/service',
      },
      // {
      //   backgroundImage: '/assets/img/service_bg.jpg',
      //   iconUrl: '/assets/img/icons/service_icon_7.png',
      //   index: '07',
      //   title: 'Dental Care',
      //   subtitle: 'Medical competitor research startup to financial',
      //   link: '/service/service-details',
      // },
      // {
      //   backgroundImage: '/assets/img/service_bg.jpg',
      //   iconUrl: '/assets/img/icons/service_icon_8.png',
      //   index: '08',
      //   title: 'Cardiology',
      //   subtitle: 'Medical competitor research startup to financial',
      //   link: '/service/service-details',
      // },
    ],
    
    footerText:
      'Delivering tomorrow’s health care for your family.<br>medical this View',
    footerLink: '/',
    footerLinkText: '',
  };


const page = () => {
    return (
        <div>
            
        <Section
        className={'cs_page_heading cs_bg_filed cs_center'}
        backgroundImage="/assets/img/banner2.jpg"
      >
        <PageHeading data={headingData} />
      </Section>

      <Section
          topSpaceLg="80"
          topSpaceMd="120"
          bottomSpaceLg="80"
          bottomSpaceMd="120"
        >
          <Service data={serviceData} />
        </Section>

        </div>
    );
};

export default page;