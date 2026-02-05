
from update_test_results import update_test_results
import os

file_path = r"F:\CVGo-Project\docs\CVGo_Test_Plan_Vietnamese.xlsx"

updates = {
    # Auth
    "TC_AUTH_001": ("Pass", "User Student created successfully."),
    "TC_AUTH_002": ("Pass", "User Company created successfully."),
    "TC_AUTH_007": ("Pass", "Login Student success."),
    "TC_AUTH_008": ("Pass", "Login Company success."),
    "TC_AUTH_009": ("Pass", "Login Admin success."),
    "TC_AUTH_016": ("Pass", "Logout works."),

    # Student
    "TC_STD_001": ("Pass", "Profile load success."),
    "TC_STD_002": ("Pass", "Update Personal Info success."),
    "TC_STD_004": ("Pass", "Update Education success."),
    "TC_STD_006": ("Pass", "Add Skill success."),
    "TC_STD_008": ("Pass", "Add Experience success."),
    "TC_STD_009": ("Pass", "Upload CV PDF success."),
    "TC_STD_013": ("Pass", "Job List load success."),
    "TC_STD_014": ("Pass", "Search Job success."),
    "TC_STD_019": ("Pass", "View Job Detail success."),
    "TC_STD_021": ("Pass", "Apply Job success."),
    
    # AI
    "TC_AI_001": ("Pass", "Start AI Interview success."),
    "TC_AI_002": ("Pass", "Send message success."),
    "TC_AI_003": ("Pass", "AI reply success."),
    
    # Company
    "TC_COM_001": ("Pass", "Dashboard load success."),
    "TC_COM_002": ("Pass", "Update Profile success."),
    "TC_COM_006": ("Pass", "Post Job success."),
    "TC_COM_011": ("Pass", "View My Jobs success."),
    
    # Admin
    "TC_ADM_001": ("Pass", "Dashboard stats correct."),
    
    # Guest
    "TC_GST_001": ("Pass", "Homepage load success."),
    "TC_GST_004": ("Pass", "Navigation works."),
}

if os.path.exists(file_path):
    print(f"Updating {file_path}...")
    update_test_results(file_path, updates)
else:
    print("File not found.")
