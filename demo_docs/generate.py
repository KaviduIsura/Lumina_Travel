import csv
import subprocess
import sys

def install(package):
    subprocess.check_call([sys.executable, "-m", "pip", "install", package])

try:
    import docx
except ImportError:
    install('python-docx')
    import docx

try:
    from fpdf import FPDF
except ImportError:
    install('fpdf2')
    from fpdf import FPDF

# 1. Create CSV
with open('flight_schedules.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['Flight Number', 'Destination', 'Departure Time', 'Status', 'Gate'])
    writer.writerow(['LT-801', 'Bali (DPS)', '08:30 AM', 'On Time', 'Terminal 2'])
    writer.writerow(['LT-405', 'Kyoto (KIX)', '10:15 AM', 'Delayed', 'Terminal 1'])
    writer.writerow(['LT-992', 'Swiss Alps (ZRH)', '02:45 PM', 'On Time', 'Terminal 3'])
    writer.writerow(['LT-100', 'Maldives (MLE)', '06:00 AM', 'Cancelled', 'Terminal 4'])

# 2. Create DOCX
doc = docx.Document()
doc.add_heading('LuminaTravel VIP Luxury Packages 2026', 0)
doc.add_paragraph('Welcome to LuminaTravel. Here are our exclusive luxury packages for our VIP members.')
doc.add_heading('1. The Maldivian Dream', level=2)
doc.add_paragraph('A 10-day retreat in a private overwater bungalow in the Maldives. Includes a private butler, unlimited scuba diving, and a daily spa treatment. Price: $12,500 per person.')
doc.add_heading('2. Kyoto Cherry Blossom Special', level=2)
doc.add_paragraph('Experience the spring in Japan with a 7-day guided tour across Kyoto. Includes exclusive tea ceremonies and access to private gardens. Price: $8,200 per person.')
doc.save('vip_packages.docx')

# 3. Create PDF
pdf = FPDF()
pdf.add_page()
pdf.set_font("helvetica", size=12)
pdf.cell(200, 10, txt="LuminaTravel Refund and Cancellation Policy", ln=1, align='C')
pdf.cell(200, 10, txt="", ln=1)
pdf.multi_cell(0, 10, txt="1. Full Refund: Cancellations made at least 30 days before the departure date are eligible for a 100% full refund.\n\n2. Partial Refund: Cancellations made between 15 and 29 days before departure will incur a 30% cancellation fee.\n\n3. No Refund: Any cancellations made less than 14 days before the scheduled departure date are non-refundable.\n\n4. Emergency Exceptions: Medical emergencies must be accompanied by a certified doctor's note and sent to support@luminatravel.com within 48 hours to be considered for a travel credit.")
pdf.output("cancellation_policy.pdf")

print("Docs generated successfully!")
