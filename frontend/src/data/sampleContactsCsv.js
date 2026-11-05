// Sample CSV content for small business contacts in India
export const SAMPLE_CONTACTS_CSV = `Full Name,Phone Number,Email Address,City,Locality,Tags
Aarav Deshmukh,+91 98220 11452,aarav.deshmukh@gmail.com,Pune,Koregaon Park,VIP;Sourdough Lover
Ananya Kulkarni,+91 94230 88721,ananya.kulkarni@infosys.com,Pune,Hinjewadi,Corporate;Diwali Buyer
Rohan Joshi,+91 98811 44320,rohan.j@techmahindra.com,Pune,FC Road,Regular;Student
Pooja Patil,+91 97654 32189,pooja.patil@outlook.com,Pune,Kothrud,VIP;Eggless
Vikram Shinde,+91 98901 77654,vikram.shinde@tcs.com,Pune,Viman Nagar,Corporate
Sneha Gokhale,+91 99224 55678,sneha.gokhale@gmail.com,Pune,Aundh,Wedding Cake;VIP
Aditya Mehta,+91 98233 44556,aditya.mehta@wipro.com,Pune,Kalyani Nagar,Weekend Shopper
Tanvi Godbole,+91 96570 12345,tanvi.godbole@yahoo.com,Pune,Prabhat Road,Regular;Festive
Kunal Agarwal,+91 98908 65432,kunal.ag@cognizant.com,Pune,Baner,Corporate;VIP
Meera Ranade,+91 94220 99887,meera.ranade@gmail.com,Pune,Deccan,Regular;Eggless`;

export function downloadSampleCsv() {
  const blob = new Blob([SAMPLE_CONTACTS_CSV], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'marketmate_sample_contacts_india.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
