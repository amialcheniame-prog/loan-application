export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

class ApiService {
  private baseUrl = "https://dummyjson.com";
  private categoriesCache: Category[] | null = null;

  async getCategories(): Promise<Category[]> {
    if (this.categoriesCache) {
      return this.categoriesCache;
    }

    try {
      const response = await fetch(`${this.baseUrl}/products/category-list`);
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const categories: string[] = await response.json();

      this.categoriesCache = categories.map((category) => ({
        slug: category,
        name: this.formatCategoryName(category),
        url: category,
      }));

      return this.categoriesCache;
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [
        { slug: "technology", name: "Технологии", url: "technology" },
        { slug: "finance", name: "Финансы", url: "finance" },
        { slug: "healthcare", name: "Здравоохранение", url: "healthcare" },
        { slug: "education", name: "Образование", url: "education" },
        { slug: "retail", name: "Розничная торговля", url: "retail" },
      ];
    }
  }

  async submitApplication(data: { title: string }): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/products/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      const result = await response.json();
      return {
        data: result,
        success: true,
        message: "Application submitted successfully",
      };
    } catch (error) {
      console.error("Error submitting application:", error);
      return {
        data: null,
        success: false,
        message: "Failed to submit application",
      };
    }
  }

  private formatCategoryName(category: string): string {
    // Convert slug to readable name
    const translations: { [key: string]: string } = {
      smartphones: "Смартфоны",
      laptops: "Ноутбуки",
      fragrances: "Парфюмерия",
      skincare: "Уход за кожей",
      groceries: "Продукты",
      "home-decoration": "Декор для дома",
      furniture: "Мебель",
      tops: "Топы",
      "womens-dresses": "Женские платья",
      "womens-shoes": "Женская обувь",
      "mens-shirts": "Мужские рубашки",
      "mens-shoes": "Мужская обувь",
      "mens-watches": "Мужские часы",
      "womens-watches": "Женские часы",
      "womens-bags": "Женские сумки",
      "womens-jewellery": "Женские украшения",
      sunglasses: "Солнцезащитные очки",
      automotive: "Автомобили",
      motorcycle: "Мотоциклы",
      lighting: "Освещение",
    };

    return (
      translations[category] ||
      category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ")
    );
  }
}

export const apiService = new ApiService();
