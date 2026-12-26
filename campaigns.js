// Campaign dates use local calendar dates in YYYY-MM-DD format.
export const defaultCampaigns=[
 {name:'New Year',tag:'New Year 2027',title:'A fresh start for your pantry',text:'Welcome 2027 with Indian grocery favourites, festive treats and special pantry offers.',cta:'Shop New Year offers',collection:'Offers',image:0,season:'New Year offers',desc:'Save on selected pantry staples, snacks and festive favourites.'},
 {name:'Sankranti',tag:'Sankranti harvest',title:'Celebrate Sankranti',text:'Bring home rice, jaggery, sesame and ghee for your harvest celebrations.',cta:'Shop Sankranti essentials',collection:'Sankranti',image:2,season:'Sankranti essentials',desc:'Rice, jaggery, sesame and ghee for harvest celebrations.'},
 {name:'Pantry',tag:'Everyday essentials',title:'Stock up for the New Year',text:'Explore rice, spices, dal and fresh produce for your weekly shop.',cta:'Shop all groceries',collection:'All',image:1,season:'Everyday groceries',desc:'Explore fresh produce and pantry essentials.'}
];

export function activeCampaignIndex(campaigns, date = new Date()) {
  const today = [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
  const index = campaigns.findIndex(c => c.start && c.end && c.start <= today && today <= c.end);
  return index < 0 ? 0 : index;
}
