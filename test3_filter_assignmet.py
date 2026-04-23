import csv

def filter_assignment_data(input_file, output_file):
    with open(input_file, mode='r', newline='', encoding='utf-8') as infile:
        reader = csv.DictReader(infile)
        rows = list(reader)
        
    total_price_per_foot = 0
    row_count = 0
    
    for row in rows:
        try:
            sq_ft = float(row['sq__ft'])
            price = float(row['price'])
            if sq_ft > 0:
                total_price_per_foot += (price / sq_ft)
                row_count += 1
        except ValueError:
            continue
        
    avg_price_per_foot = total_price_per_foot / row_count
    
    filtered_rows = []
    for row in rows:
        try:
            sq_ft = float(row['sq__ft'])
            price = float(row['price'])
            if sq_ft > 0:
                price_per_foot = price / sq_ft
                if price_per_foot < avg_price_per_foot:
                    filtered_rows.append(row)
        except ValueError:
            continue
        
    with open(output_file, mode='w', newline='', encoding='utf-8') as outfile:
        writer = csv.DictWriter(outfile, fieldnames=reader.fieldnames)
        writer.writeheader()
        writer.writerows(filtered_rows)
    
filter_assignment_data("assignment data (1).csv", "filtered_assignment_data.csv")
