# -*- coding: utf-8 -*-
"""Convert generated PNG photos to compressed JPGs with final names."""
import os
from PIL import Image

SRC = r"D:\workbuddy1\0818\public\images\gen"
DST = r"D:\workbuddy1\0818\public\images"

MAPPING = {
    "Warm_and_inviting_modern_resta": "restaurant",
    "Modern_hair_salon_interior__ro": "hair-salon",
    "Bright_modern_dental_clinic_tr": "dental-clinic",
    "Professional_cleaning_service_": "cleaning-service",
    "Clean_modern_auto_repair_works": "auto-repair",
    "Friendly_pet_grooming_salon_in": "pet-grooming",
    "Modern_boutique_fitness_gym_in": "fitness",
    "Modern_professional_office_int": "professional-services",
    "Web_designer_workspace__large_": "design",
    "Developer_coding_workspace__du": "development",
    "Website_redesign_concept__lapt": "redesign",
    "Hand_holding_a_smartphone_disp": "mobile",
    "Contact_and_enquiry_concept__p": "contact",
    "Hand_holding_smartphone_showin": "maps",
    "SEO_analytics_concept__laptop_": "seo",
    "Website_launch_success__laptop": "deploy",
    "Friendly_business_consultation": "step-1",
    "Designer_creating_a_website_ho": "step-2",
    "Client_reviewing_a_website_des": "step-3",
    "Newly_launched_website_live_on": "step-4",
    "Cozy_creative_web_design_studi": "about-studio",
    "Web_developer_working_at_a_des": "about-dev",
    "Responsive_design_testing__lap": "about-mobile",
    "Outdated_old_website_from_the_": "redesign-old",
    "Modern_sleek_website_homepage_": "redesign-new",
}

def main():
    files = [f for f in os.listdir(SRC) if f.lower().endswith(".png")]
    used = set()
    ok, fail = 0, 0
    for fname in files:
        stem = fname.rsplit("_2026-", 1)[0]
        name = MAPPING.get(stem)
        if name is None:
            # try prefix match
            for prefix, target in MAPPING.items():
                if stem.startswith(prefix[:30]):
                    name = target
                    break
        if name is None:
            print("NO MAPPING:", fname)
            fail += 1
            continue
        if name in used:
            print("DUPLICATE target:", name, fname)
            fail += 1
            continue
        used.add(name)
        src_path = os.path.join(SRC, fname)
        dst_path = os.path.join(DST, name + ".jpg")
        with Image.open(src_path) as im:
            im = im.convert("RGB")
            # resize to max width 1200 to keep pages fast
            if im.width > 1200:
                h = int(im.height * 1200 / im.width)
                im = im.resize((1200, h), Image.LANCZOS)
            im.save(dst_path, "JPEG", quality=82, optimize=True, progressive=True)
        ok += 1
        print("OK", name + ".jpg", os.path.getsize(dst_path) // 1024, "KB")
    print("done ok=%d fail=%d total_targets=%d" % (ok, fail, len(MAPPING)))
    missing = set(MAPPING.values()) - used
    if missing:
        print("MISSING:", sorted(missing))

if __name__ == "__main__":
    main()
