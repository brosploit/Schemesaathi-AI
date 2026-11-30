
import sqlite3
from backend.database import get_connection

def update_database():
    connection = get_connection()

    try:
        cursor = connection.cursor()

        # Start a transaction
        cursor.execute("BEGIN")

        # Keep the three existing schemes and correct categories
        cursor.execute(
            "UPDATE schemes SET category = ? WHERE id = 2",
            ("Insurance",)
        )
        cursor.execute(
            "UPDATE schemes SET category = ? WHERE id = 3",
            ("Finance",)
        )

        # Remove the two old schemes
        cursor.execute(
            "DELETE FROM schemes WHERE id IN (4, 5)"
        )

        # New schemes
        new_schemes = [
            (
                "Namo Shetkari Maha Samman Nidhi Yojana",
                "Maharashtra",
                "Agriculture",
                "Additional state income support for eligible PM-KISAN beneficiaries.",
                "Maharashtra farmers approved under PM-KISAN.",
                "Additional ₹6,000 per year, subject to scheme conditions.",
                "PM-KISAN Registration Number; Aadhaar-linked bank account; Maharashtra residence proof.",
                "Eligible PM-KISAN beneficiaries are considered through the applicable state process.",
                "https://mahadbt.maharashtra.gov.in"
            ),
            (
                "Pradhan Mantri KUSUM Solar Pump Scheme",
                "All India",
                "Subsidy",
                "Scheme supporting installation of solar pumps for agricultural use.",
                "Eligibility depends on the applicable component and state implementation rules.",
                "Financial assistance for eligible solar pump installations; amount varies by component and state.",
                "Aadhaar Card; land records; bank details; other documents required by the state portal.",
                "Apply through the applicable state implementation agency.",
                "https://kusum.mahaurja.com"
            ),
            (
                "Post-Matric Scholarship Scheme",
                "All India",
                "Education",
                "Scholarship support for eligible students pursuing education after Class 10.",
                "Eligibility, category and income limits depend on the specific scholarship and state.",
                "Scholarship assistance as per the applicable scheme rules.",
                "Class 10 marksheet; admission proof; caste certificate if applicable; income certificate; bank details.",
                "Apply through the National Scholarship Portal or the applicable state portal.",
                "https://scholarships.gov.in"
            ),
            (
                "PM Vidya Lakshmi Education Loan Scheme",
                "All India",
                "Education",
                "Portal for students to explore and apply for education loans.",
                "Indian students admitted to eligible higher education courses; bank conditions apply.",
                "Education loan options and applicable interest support subject to eligibility and bank approval.",
                "Admission letter; fee structure; academic records; identity proof; income documents; bank details.",
                "Register on the portal and submit an education loan application to participating banks.",
                "https://www.vidyalakshmi.co.in"
            ),
            (
                "Pradhan Mantri Mudra Yojana (PMMY)",
                "All India",
                "Finance",
                "Collateral-free institutional credit for eligible small and micro business activities.",
                "Eligible non-farm micro and small business applicants, subject to lender assessment.",
                "Business loans under applicable MUDRA categories and current lending rules.",
                "Identity proof; address proof; business details; bank documents; lender-specific documents.",
                "Apply through a participating bank or lending institution.",
                "https://www.mudra.org.in"
            ),
            (
                "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
                "All India",
                "Finance",
                "Financial inclusion scheme supporting access to basic banking services.",
                "Eligible individuals without an existing basic bank account, subject to bank rules.",
                "Basic banking access and applicable RuPay card, insurance and overdraft benefits subject to scheme conditions.",
                "Aadhaar or accepted identity documents; photographs; other documents required by the bank.",
                "Visit a participating bank branch or Bank Mitra to apply for an account.",
                "https://pmjdy.gov.in"
            )
        ]

        for scheme in new_schemes:
            cursor.execute("""
                INSERT INTO schemes (
                    name, state, category, description, eligibility,
                    benefits, documents, application_process,
                    official_url, source, last_verified
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, scheme + (
                "Frontend-provided information; official verification pending",
                None
            ))

        # Confirm exactly nine records
        count = cursor.execute(
            "SELECT COUNT(*) FROM schemes"
        ).fetchone()[0]

        if count != 9:
            raise ValueError(
                f"Expected 9 schemes, but found {count}"
            )

        connection.commit()
        print("Database updated successfully!")
        print("Total schemes:", count)

    except Exception:
        connection.rollback()
        print("Update failed. All changes rolled back.")
        raise

    finally:
        connection.close()


if __name__ == "__main__":
    update_database()
