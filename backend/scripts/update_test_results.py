
import pandas as pd
import sys
import os
from datetime import datetime
from openpyxl import load_workbook

def update_test_results(file_path, updates):
    """
    Updates the Excel file with test results.
    updates: dict of {TestID: (Status, ActualResult)}
    """
    try:
        # Load the workbook
        wb = load_workbook(file_path)
        if 'Test Cases' not in wb.sheetnames:
            print("Error: Sheet 'Test Cases' not found.")
            return
        
        ws = wb['Test Cases']
        
        # Find headers
        headers = {}
        header_row = 1
        for cell in ws[header_row]:
            if cell.value:
                headers[cell.value] = cell.column
        
        # Mapping for Vietnamese headers
        col_id = "ID"
        col_status = "Trạng thái (Pass/Fail)"
        col_actual = "Kết quả thực tế"
        col_tester = "Người test"
        col_date = "Ngày test"

        required_headers = [col_id, col_status, col_actual, col_tester, col_date]
        for h in required_headers:
            if h not in headers:
                print(f"Error: Column '{h}' not found. Available: {list(headers.keys())}")
                return

        # Iterate rows and update
        updated_count = 0
        current_date = datetime.now().strftime("%d/%m/%Y")
        tester_name = "AI Agent" 

        for row in ws.iter_rows(min_row=2):
            # Get ID cell value
            id_col_idx = headers[col_id] - 1
            id_cell = row[id_col_idx]
            test_id = id_cell.value
            
            if test_id in updates:
                status, actual_res = updates[test_id]
                
                # Update cells
                row[headers[col_status] - 1].value = status
                row[headers[col_actual] - 1].value = actual_res
                row[headers[col_tester] - 1].value = tester_name
                row[headers[col_date] - 1].value = current_date
                updated_count += 1
                
        wb.save(file_path)
        print(f"Successfully updated {updated_count} test cases.")
        
    except Exception as e:
        print(f"Error updating excel: {e}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        file_path = sys.argv[1]
