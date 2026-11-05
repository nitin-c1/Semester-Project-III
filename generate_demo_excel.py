import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import csv

customers_data = [
    # Pune
    ("Aarav Sharma", 24, "Male", "Pune - Kothrud", "+91 98201 11201", "aarav.sharma@gmail.com", 8400, 7, "Young Techie"),
    ("Priya Deshmukh", 29, "Female", "Pune - Baner", "+91 98202 22302", "priya.deshmukh@outlook.com", 24500, 14, "VIP Shopper"),
    ("Rohan Joshi", 34, "Male", "Pune - Viman Nagar", "+91 98203 33403", "rohan.joshi@yahoo.com", 12800, 9, "Young Professional"),
    ("Sneha Kulkarni", 31, "Female", "Pune - Kothrud", "+91 98204 44504", "sneha.k@gmail.com", 16400, 11, "Family Shopper"),
    ("Tanvi Shinde", 26, "Female", "Pune - Aundh", "+91 98205 55605", "tanvi.s@gmail.com", 14700, 9, "Young Trendsetter"),
    ("Manish Tiwari", 62, "Male", "Pune - Kothrud", "+91 98206 66706", "m.tiwari@gmail.com", 19800, 11, "Affluent Senior"),
    ("Sunita Rao", 54, "Female", "Pune - Deccan", "+91 98207 77807", "sunita.rao@gmail.com", 21400, 13, "Affluent Senior"),
    ("Sameer Sheikh", 26, "Male", "Pune - Viman Nagar", "+91 98208 88908", "sameer.s@gmail.com", 9300, 6, "Young Professional"),
    ("Pallavi Shinde", 43, "Female", "Pune - Hadapsar", "+91 98209 99009", "pallavi.shinde@gmail.com", 14200, 9, "Family Shopper"),
    ("Samarth Kulkarni", 22, "Male", "Pune - Kothrud", "+91 98210 10110", "samarth.k@student.in", 5100, 4, "Student / Gen-Z"),
    ("Jatin Chawla", 30, "Male", "Pune - Baner", "+91 98211 11211", "jatin.c@gmail.com", 13900, 8, "Young Professional"),
    ("Isha Sen", 23, "Female", "Pune - Koregaon Park", "+91 98212 12312", "isha.sen@gmail.com", 9800, 6, "Gen-Z Trendsetter"),
    ("Tushar Godse", 48, "Male", "Pune - Deccan", "+91 98213 13413", "tushar.g@godse.net", 32500, 17, "VIP High Spender"),
    ("Aniket Patil", 27, "Male", "Pune - Wakad", "+91 98214 14514", "aniket.patil@gmail.com", 11200, 7, "Young Professional"),
    ("Pooja Kadam", 35, "Female", "Pune - Koregaon Park", "+91 98215 15615", "pooja.kadam@gmail.com", 27800, 15, "VIP Shopper"),
    ("Nitin Gaikwad", 51, "Male", "Pune - Kothrud", "+91 98216 16716", "nitin.g@gmail.com", 23400, 12, "Affluent Senior"),
    ("Sayali Bhosale", 21, "Female", "Pune - FC Road", "+91 98217 17817", "sayali.b@gmail.com", 4600, 3, "Student / Gen-Z"),
    ("Omkar More", 38, "Male", "Pune - Magarpatta", "+91 98218 18918", "omkar.m@tech.com", 18900, 11, "Family Shopper"),
    ("Swati Jagtap", 45, "Female", "Pune - Baner", "+91 98219 19019", "swati.j@gmail.com", 22100, 13, "Family Shopper"),
    ("Ganesh Phadke", 66, "Male", "Pune - Sadashiv Peth", "+91 98220 20120", "ganesh.phadke@gmail.com", 16200, 10, "Affluent Senior"),

    # Mumbai
    ("Priya Iyer", 29, "Female", "Mumbai - Bandra", "+91 98221 21221", "priya.iyer@outlook.com", 28500, 16, "VIP Shopper"),
    ("Aditya Mehta", 27, "Male", "Mumbai - Andheri West", "+91 98222 22322", "aditya.mehta@hotmail.com", 11500, 8, "Young Professional"),
    ("Gautam Singhania", 49, "Male", "Mumbai - Colaba", "+91 98223 23423", "gautam.s@premium.in", 47500, 22, "VIP High Spender"),
    ("Karan Kapoor", 37, "Male", "Mumbai - Powai", "+91 98224 24524", "karan.k@fintech.io", 29400, 16, "VIP Shopper"),
    ("Rhea Chakraborty", 30, "Female", "Mumbai - Bandra", "+91 98225 25625", "rhea.c@gmail.com", 31200, 17, "VIP Shopper"),
    ("Farhan Akhtar", 40, "Male", "Mumbai - Bandra", "+91 98226 26726", "farhan.a@gmail.com", 41200, 20, "VIP High Spender"),
    ("Radhika Merchant", 29, "Female", "Mumbai - Worli", "+91 98227 27827", "radhika.m@lux.com", 49200, 23, "VIP High Spender"),
    ("Ayesha Takia", 32, "Female", "Mumbai - Andheri West", "+91 98228 28928", "ayesha.t@gmail.com", 17600, 11, "Fashion Regular"),
    ("Varun Grover", 38, "Male", "Mumbai - Versova", "+91 98229 29029", "varun.g@writer.io", 21500, 12, "Creative Regular"),
    ("Tara Sutaria", 25, "Female", "Mumbai - Bandra", "+91 98230 30130", "tara.s@gmail.com", 33400, 18, "VIP Shopper"),
    ("Kabir Sawant", 33, "Male", "Mumbai - Dadar", "+91 98231 31231", "kabir.sawant@gmail.com", 14300, 9, "Young Professional"),
    ("Neha Dhupia", 42, "Female", "Mumbai - Juhu", "+91 98232 32332", "neha.d@gmail.com", 36800, 19, "VIP High Spender"),
    ("Sanjay Leela", 58, "Male", "Mumbai - Juhu", "+91 98233 33433", "sanjay.l@films.com", 54000, 26, "VIP High Spender"),
    ("Alia Fernandes", 23, "Female", "Mumbai - Bandra", "+91 98234 34534", "alia.f@gmail.com", 10200, 6, "Gen-Z Trendsetter"),
    ("Cyrus Broacha", 47, "Male", "Mumbai - Malabar Hill", "+91 98235 35635", "cyrus.b@gmail.com", 38900, 21, "VIP High Spender"),
    ("Zeenat Aman", 68, "Female", "Mumbai - Juhu", "+91 98236 36736", "zeenat.a@gmail.com", 29400, 14, "Affluent Senior"),
    ("Devendra Shah", 55, "Male", "Mumbai - Ghatkopar", "+91 98237 37837", "devendra.shah@gmail.com", 26700, 15, "Business Owner"),
    ("Bhavna Panday", 39, "Female", "Mumbai - Khar", "+91 98238 38938", "bhavna.p@gmail.com", 34500, 18, "VIP Shopper"),

    # Bengaluru
    ("Ananya Roy", 22, "Female", "Bengaluru - Koramangala", "+91 98239 39039", "ananya.roy@gmail.com", 6300, 5, "Gen-Z Trendsetter"),
    ("Meera Nair", 52, "Female", "Bengaluru - Indiranagar", "+91 98240 40140", "meera.nair@icloud.com", 28400, 15, "Affluent Senior"),
    ("Pooja Hegde", 28, "Female", "Bengaluru - Whitefield", "+91 98241 41241", "pooja.h@techcorp.com", 21900, 13, "Young Professional"),
    ("Siddharth Rao", 39, "Male", "Bengaluru - HSR Layout", "+91 98242 42342", "sid.rao@startup.co", 26800, 15, "VIP Shopper"),
    ("Nikhil Kamath", 35, "Male", "Bengaluru - Indiranagar", "+91 98243 43443", "nikhil.k@invest.in", 52000, 25, "VIP High Spender"),
    ("Nandini Das", 27, "Female", "Bengaluru - Koramangala", "+91 98244 44544", "nandini.das@fintech.co", 16200, 10, "Young Professional"),
    ("Kartik Ayyar", 31, "Male", "Bengaluru - Bellandur", "+91 98245 45645", "kartik.ayyar@cloud.in", 17900, 11, "Young Professional"),
    ("Rashmika Mandanna", 26, "Female", "Bengaluru - Indiranagar", "+91 98246 46746", "rashmika.m@gmail.com", 38200, 20, "VIP High Spender"),
    ("Vikram Sarabhai", 44, "Male", "Bengaluru - Malleshwaram", "+91 98247 47847", "v.sarabhai@space.in", 25100, 14, "Family Shopper"),
    ("Shraddha Srinath", 32, "Female", "Bengaluru - Jayanagar", "+91 98248 48948", "shraddha.s@gmail.com", 19400, 12, "Young Professional"),
    ("Vinay Kumar", 48, "Male", "Bengaluru - Electronic City", "+91 98249 49049", "vinay.k@techgiant.com", 22800, 13, "Family Shopper"),
    ("Chitra Ramkrishna", 57, "Female", "Bengaluru - Sadashivnagar", "+91 98250 50150", "chitra.r@finance.in", 36200, 17, "Affluent Senior"),

    # Delhi NCR
    ("Vikram Malhotra", 46, "Male", "Delhi - Connaught Place", "+91 98251 51251", "v.malhotra@business.in", 38900, 18, "VIP High Spender"),
    ("Deepak Verma", 41, "Male", "Delhi - South Ex", "+91 98252 52352", "deepak.v@verma.co", 22100, 13, "Family Shopper"),
    ("Akansha Dixit", 21, "Female", "Delhi - Hauz Khas", "+91 98253 53453", "akansha.d@delhi.ac.in", 5600, 4, "Student / Gen-Z"),
    ("Harsh Vardhan", 31, "Male", "Delhi - Gurgaon Sec 54", "+91 98254 54554", "harsh.v@mnc.com", 33800, 16, "VIP High Spender"),
    ("Sanjana Kapoor", 23, "Female", "Delhi - Saket", "+91 98255 55655", "sanjana.k@gmail.com", 8100, 5, "Gen-Z Trendsetter"),
    ("Rohit Bal", 50, "Male", "Delhi - Defence Colony", "+91 98256 56756", "rohit.bal@delhiclub.in", 36400, 17, "VIP High Spender"),
    ("Komal Pandey", 28, "Female", "Delhi - Vasant Kunj", "+91 98257 57857", "komal.p@fashionista.in", 28800, 16, "VIP Shopper"),
    ("Aman Gupta", 36, "Male", "Delhi - Civil Lines", "+91 98258 58958", "aman.gupta@audio.in", 46200, 22, "VIP High Spender"),
    ("Namita Thapar", 44, "Female", "Delhi - Greater Kailash", "+91 98259 59059", "namita.t@pharma.com", 41500, 21, "VIP High Spender"),
    ("Peyush Bansal", 38, "Male", "Delhi - Pitampura", "+91 98260 60160", "peyush.b@eyewear.com", 44800, 23, "VIP High Spender"),
    ("Kriti Sanon", 30, "Female", "Delhi - Punjabi Bagh", "+91 98261 61261", "kriti.s@gmail.com", 31900, 17, "VIP Shopper"),
    ("Raghav Juyal", 29, "Male", "Delhi - Noida Sec 62", "+91 98262 62362", "raghav.j@dance.io", 14500, 9, "Young Professional"),
    ("Prerna Sharma", 35, "Female", "Delhi - Dwarka", "+91 98263 63463", "prerna.s@gmail.com", 18200, 11, "Family Shopper"),
    ("Rajesh Khanna", 63, "Male", "Delhi - Karol Bagh", "+91 98264 64564", "rajesh.khanna@gmail.com", 21000, 12, "Affluent Senior"),

    # Hyderabad
    ("Kabir Khan", 19, "Male", "Hyderabad - Banjara Hills", "+91 98265 65665", "kabir.k@gmail.com", 4200, 3, "Student / Gen-Z"),
    ("Naveen Reddy", 44, "Male", "Hyderabad - Gachibowli", "+91 98266 66766", "naveen.r@gmail.com", 17800, 10, "Family Shopper"),
    ("Zoya Qureshi", 27, "Female", "Hyderabad - Jubilee Hills", "+91 98267 67867", "zoya.q@gmail.com", 27300, 14, "VIP Shopper"),
    ("Vijay Deverakonda", 32, "Male", "Hyderabad - Jubilee Hills", "+91 98268 68968", "vijay.d@rowdy.in", 39800, 19, "VIP High Spender"),
    ("Samantha Ruth", 34, "Female", "Hyderabad - Banjara Hills", "+91 98269 69069", "samantha.r@gmail.com", 37400, 18, "VIP High Spender"),
    ("Srikanth Reddy", 49, "Male", "Hyderabad - Madhapur", "+91 98270 70170", "srikanth.reddy@tech.com", 25300, 14, "Family Shopper"),
    ("Anupama Parameswaran", 26, "Female", "Hyderabad - HITEC City", "+91 98271 71271", "anupama.p@gmail.com", 16800, 10, "Young Professional"),
    ("Venkat Rao", 59, "Male", "Hyderabad - Begumpet", "+91 98272 72372", "venkat.rao@gmail.com", 20400, 12, "Affluent Senior"),

    # Kolkata
    ("Rahul Bose", 58, "Male", "Kolkata - Salt Lake", "+91 98273 73473", "rahul.bose@gmail.com", 15600, 9, "Mature Regular"),
    ("Shreya Ghoshal", 36, "Female", "Kolkata - Park Street", "+91 98274 74574", "shreya.g@gmail.com", 20500, 12, "Regular Shopper"),
    ("Ankita Banerjee", 35, "Female", "Kolkata - Salt Lake", "+91 98275 75675", "ankita.b@gmail.com", 15400, 10, "Family Shopper"),
    ("Kishore Kumar", 67, "Male", "Kolkata - Ballygunge", "+91 98276 76776", "k.kumar@kolkata.org", 18700, 11, "Affluent Senior"),
    ("Rituparna Sengupta", 48, "Female", "Kolkata - Alipore", "+91 98277 77877", "rituparna.s@gmail.com", 28900, 15, "VIP Shopper"),
    ("Abir Chatterjee", 41, "Male", "Kolkata - New Town", "+91 98278 78978", "abir.c@gmail.com", 17200, 10, "Family Shopper"),
    ("Mimi Chakraborty", 30, "Female", "Kolkata - Park Street", "+91 98279 79079", "mimi.c@gmail.com", 23100, 13, "Young Professional"),
    ("Subhasis Mukherjee", 64, "Male", "Kolkata - Shyambazar", "+91 98280 80180", "subhasis.m@gmail.com", 13800, 8, "Affluent Senior"),

    # Ahmedabad
    ("Kavita Patel", 38, "Female", "Ahmedabad - Navrangpura", "+91 98281 81281", "kavita.p@gmail.com", 19200, 12, "Festive Shopper"),
    ("Bhavna Chauhan", 39, "Female", "Ahmedabad - Bodakdev", "+91 98282 82382", "bhavna.c@gmail.com", 19800, 12, "Family Shopper"),
    ("Gautam Adani", 59, "Male", "Ahmedabad - SG Highway", "+91 98283 83483", "gautam.a@biz.in", 58000, 28, "VIP High Spender"),
    ("Dharmesh Shah", 46, "Male", "Ahmedabad - Satellite", "+91 98284 84584", "dharmesh.shah@gmail.com", 24600, 14, "Family Shopper"),
    ("Falguni Nayar", 53, "Female", "Ahmedabad - Vastrapur", "+91 98285 85685", "falguni.n@beauty.com", 42300, 21, "VIP High Spender"),
    ("Pranav Mistry", 37, "Male", "Ahmedabad - Prahlad Nagar", "+91 98286 86786", "pranav.m@techlab.io", 27400, 15, "VIP Shopper"),
    ("Komal Shah", 27, "Female", "Ahmedabad - Navrangpura", "+91 98287 87887", "komal.shah@gmail.com", 13200, 8, "Young Professional"),

    # Chennai
    ("Arjun Das", 25, "Male", "Chennai - Adyar", "+91 98288 88988", "arjun.das@zoho.com", 11200, 8, "Young Professional"),
    ("Trisha Krishnan", 34, "Female", "Chennai - Besant Nagar", "+91 98289 89089", "trisha.k@gmail.com", 25900, 14, "VIP Shopper"),
    ("Dhanush Raja", 39, "Male", "Chennai - Alwarpet", "+91 98290 90190", "dhanush.r@cinema.in", 35400, 17, "VIP High Spender"),
    ("Nayanthara Kurian", 36, "Female", "Chennai - Poes Garden", "+91 98291 91291", "nayanthara.k@gmail.com", 43800, 22, "VIP High Spender"),
    ("Karthik Sivakumar", 42, "Male", "Chennai - Anna Nagar", "+91 98292 92392", "karthik.s@gmail.com", 23100, 13, "Family Shopper"),
    ("Aishwarya Rajesh", 29, "Female", "Chennai - T Nagar", "+91 98293 93493", "aishwarya.r@gmail.com", 16500, 10, "Young Professional"),
    ("Sundar Pichai", 51, "Male", "Chennai - Ashok Nagar", "+91 98294 94594", "sundar.p@global.com", 56000, 27, "VIP High Spender"),

    # Chandigarh & Jaipur & Goa
    ("Simran Chadha", 33, "Female", "Chandigarh - Sector 17", "+91 98295 95695", "simran.c@gmail.com", 18300, 10, "Fashion Regular"),
    ("Abhinav Bindra", 42, "Male", "Chandigarh - Sector 9", "+91 98296 96796", "abhinav.b@sports.in", 31000, 15, "VIP High Spender"),
    ("Diljit Dosanjh", 38, "Male", "Chandigarh - Sector 35", "+91 98297 97897", "diljit.d@music.in", 48900, 24, "VIP High Spender"),
    ("Prateek Jain", 32, "Male", "Jaipur - C-Scheme", "+91 98298 98998", "prateek.j@jainjewels.com", 23100, 12, "Business Owner"),
    ("Diya Kumari", 49, "Female", "Jaipur - Civil Lines", "+91 98299 99099", "diya.k@heritage.in", 39200, 19, "VIP High Spender"),
    ("Gaurav Choudhary", 31, "Male", "Jaipur - Malviya Nagar", "+91 98300 00100", "gaurav.c@technical.io", 26400, 15, "Tech Enthusiast"),
    ("Alex Dsouza", 25, "Non-Binary", "Goa - Panaji", "+91 98301 01201", "alex.dsouza@creative.io", 12400, 7, "Creative Nomad"),
    ("Remo Fernandes", 65, "Male", "Goa - Siolim", "+91 98302 02302", "remo.f@goa.in", 21700, 12, "Affluent Senior"),
    ("Larissa D'Sa", 27, "Female", "Goa - Anjuna", "+91 98303 03403", "larissa.d@traveler.com", 19500, 11, "Lifestyle Influencer"),
    ("Kimberly Rodrigues", 24, "Non-Binary", "Goa - Candolim", "+91 98304 04504", "kim.r@nomad.io", 8900, 6, "Young Professional"),

    # Kochi & Indore & Lucknow
    ("Divya Nambiar", 28, "Female", "Kochi - Panampilly", "+91 98305 05605", "divya.n@gmail.com", 13400, 9, "Regular Shopper"),
    ("Dulquer Salmaan", 36, "Male", "Kochi - Marine Drive", "+91 98306 06706", "dulquer.s@wayfarer.in", 45600, 23, "VIP High Spender"),
    ("Parvathy Thiruvothu", 34, "Female", "Kochi - Kakkanad", "+91 98307 07807", "parvathy.t@gmail.com", 22800, 13, "Young Professional"),
    ("Zakir Khan", 34, "Male", "Indore - Vijay Nagar", "+91 98308 08908", "zakir.k@sakht.in", 31500, 16, "VIP Shopper"),
    ("Palak Muchhal", 30, "Female", "Indore - Palasia", "+91 98309 09009", "palak.m@singer.com", 24300, 14, "Young Professional"),
    ("Shubhangi Atre", 41, "Female", "Indore - Sapna Sangeeta", "+91 98310 10110", "shubhangi.a@gmail.com", 17500, 11, "Family Shopper"),
    ("Ali Fazal", 35, "Male", "Lucknow - Hazratganj", "+91 98311 11211", "ali.f@cinema.in", 28700, 15, "VIP Shopper"),
    ("Malini Awasthi", 54, "Female", "Lucknow - Gomti Nagar", "+91 98312 12312", "malini.a@folk.in", 23900, 13, "Affluent Senior"),
    ("Danish Husain", 46, "Male", "Lucknow - Chowk", "+91 98313 13413", "danish.h@culture.org", 16800, 10, "Family Shopper"),
    ("Sanyukta Tandon", 23, "Female", "Lucknow - Aliganj", "+91 98314 14514", "sanyukta.t@gmail.com", 7200, 5, "Gen-Z Trendsetter"),
    ("Prashant Tripathi", 27, "Male", "Lucknow - Gomti Nagar", "+91 98315 15615", "prashant.t@gmail.com", 12300, 8, "Young Professional"),
    ("Srishti Shrivastava", 28, "Female", "Lucknow - Mahanagar", "+91 98316 16716", "srishti.s@theatre.in", 15800, 9, "Young Professional")
]

print(f"Total Customer Records: {len(customers_data)}")

# 1. Create formatted Excel (.xlsx) file
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Customer Segmentation"

# Header columns
headers = [
    "Customer Name",
    "Age",
    "Gender",
    "Area / City",
    "Phone Number",
    "Email Address",
    "Total Spend (INR)",
    "Purchases Count",
    "Segment Persona"
]

ws.append(headers)

# Styling
header_fill = PatternFill(start_color="4F46E5", end_color="4F46E5", fill_type="solid") # Indigo 600
header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
header_align = Alignment(horizontal="center", vertical="center", wrap_text=True)

thin_border = Border(
    left=Side(style='thin', color='E2E8F0'),
    right=Side(style='thin', color='E2E8F0'),
    top=Side(style='thin', color='E2E8F0'),
    bottom=Side(style='thin', color='E2E8F0')
)

ws.row_dimensions[1].height = 28

for col_num, header_title in enumerate(headers, 1):
    cell = ws.cell(row=1, column=col_num)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_align
    cell.border = thin_border

# Add data rows
alt_fill = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")

for row_idx, row_data in enumerate(customers_data, start=2):
    ws.append(list(row_data))
    ws.row_dimensions[row_idx].height = 20
    is_alt = (row_idx % 2 == 0)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=row_idx, column=col_idx)
        cell.font = Font(name="Calibri", size=10)
        cell.border = thin_border
        if is_alt:
            cell.fill = alt_fill

        # Alignments & formatting
        if col_idx in (2, 8): # Age, Purchases
            cell.alignment = Alignment(horizontal="center", vertical="center")
        elif col_idx == 7: # Spend
            cell.alignment = Alignment(horizontal="right", vertical="center")
            cell.number_format = "₹#,##0"
        elif col_idx == 3: # Gender
            cell.alignment = Alignment(horizontal="center", vertical="center")
        else:
            cell.alignment = Alignment(horizontal="left", vertical="center")

# Auto-adjust column widths
for col in ws.columns:
    max_len = max(len(str(cell.value or '')) for cell in col)
    col_letter = get_column_letter(col[0].column)
    ws.column_dimensions[col_letter].width = max(max_len + 4, 13)

excel_path = "d:/VS Code/SemProject/customer_segmentation_120.xlsx"
wb.save(excel_path)
print(f"Saved Excel file to: {excel_path}")

# 2. Also save CSV file for convenience
csv_path = "d:/VS Code/SemProject/customer_segmentation_120.csv"
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(headers)
    writer.writerows(customers_data)

print(f"Saved CSV file to: {csv_path}")
