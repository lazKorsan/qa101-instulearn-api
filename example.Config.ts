export class Config {
    // Temel API Ayarları
    public static readonly baseURL: string = 'https://qa.instulearn.com';
    public static readonly accept: string = 'application/json';
    public static readonly contentType: string = 'application/json';
    public static readonly apiKey: string = '1234';
    public static readonly token: string = 'Current_access_token';
    public static readonly auth: string = `Bearer ${Config.token}`;
    public static readonly invalidToken: string = 'invalid-token-12345';


    // Kullanıcı Kimlik Bilgileri (Rol Bazlı)
    public static readonly adminEmail: string = 'yourAdminMail';
    public static readonly adminPassword: string = 'yourAdminPassword';

    // İleride lazım olacak diğer roller için şablon:
    // public static readonly instructorEmail: string = '...';
    // public static readonly instructorPassword: string = '...';
    // public static readonly studentEmail: string = '...';
    // public static readonly studentPassword: string = '...';

    // Hazır Ortak Header Seti (Token gerektirmeyen istekler için)

    public static admin(){
        return  {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': Config.auth
        };
    }


    public static getDefaultHeaders() {
        return {
            'Accept': this.accept,
            'Content-Type': this.contentType,
            'x-api-key': this.apiKey,
        };
    }

    // Token'lı İstekler İçin Hazır Header Seti
    public static getAuthHeaders(token: string) {
        return {
            ...this.getDefaultHeaders(),
            'Authorization': `Bearer ${token}`,
        };
    }
}