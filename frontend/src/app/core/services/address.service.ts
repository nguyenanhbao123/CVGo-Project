import { Injectable } from '@angular/core';

export interface District {
    name: string;
    code: string;
}

export interface Province {
    name: string;
    code: string;
    districts: District[];
}

@Injectable({
    providedIn: 'root'
})
export class AddressService {

    // Danh sách 63 tỉnh thành Việt Nam
    private provinces: Province[] = [
        {
            name: 'Hồ Chí Minh',
            code: 'HCM',
            districts: [
                { name: 'Quận 1', code: 'Q1' },
                { name: 'Quận 2', code: 'Q2' },
                { name: 'Quận 3', code: 'Q3' },
                { name: 'Quận 4', code: 'Q4' },
                { name: 'Quận 5', code: 'Q5' },
                { name: 'Quận 6', code: 'Q6' },
                { name: 'Quận 7', code: 'Q7' },
                { name: 'Quận 8', code: 'Q8' },
                { name: 'Quận 9', code: 'Q9' },
                { name: 'Quận 10', code: 'Q10' },
                { name: 'Quận 11', code: 'Q11' },
                { name: 'Quận 12', code: 'Q12' },
                { name: 'Quận Bình Thạnh', code: 'QBT' },
                { name: 'Quận Tân Bình', code: 'QTB' },
                { name: 'Quận Tân Phú', code: 'QTP' },
                { name: 'Quận Phú Nhuận', code: 'QPN' },
                { name: 'Quận Gò Vấp', code: 'QGV' },
                { name: 'Quận Bình Tân', code: 'QBTan' },
                { name: 'Thành phố Thủ Đức', code: 'TPTD' },
                { name: 'Huyện Củ Chi', code: 'HCC' },
                { name: 'Huyện Hóc Môn', code: 'HHM' },
                { name: 'Huyện Bình Chánh', code: 'HBC' },
                { name: 'Huyện Nhà Bè', code: 'HNB' },
                { name: 'Huyện Cần Giờ', code: 'HCG' }
            ]
        },
        {
            name: 'Hà Nội',
            code: 'HN',
            districts: [
                { name: 'Quận Ba Đình', code: 'QBD' },
                { name: 'Quận Hoàn Kiếm', code: 'QHK' },
                { name: 'Quận Tây Hồ', code: 'QTH' },
                { name: 'Quận Long Biên', code: 'QLB' },
                { name: 'Quận Cầu Giấy', code: 'QCG' },
                { name: 'Quận Đống Đa', code: 'QDD' },
                { name: 'Quận Hai Bà Trưng', code: 'QHBT' },
                { name: 'Quận Hoàng Mai', code: 'QHM' },
                { name: 'Quận Thanh Xuân', code: 'QTX' },
                { name: 'Quận Nam Từ Liêm', code: 'QNTL' },
                { name: 'Quận Bắc Từ Liêm', code: 'QBTL' },
                { name: 'Quận Hà Đông', code: 'QHD' },
                { name: 'Huyện Ba Vì', code: 'HBV' },
                { name: 'Huyện Chương Mỹ', code: 'HCM' },
                { name: 'Huyện Đan Phượng', code: 'HDP' },
                { name: 'Huyện Đông Anh', code: 'HDA' },
                { name: 'Huyện Gia Lâm', code: 'HGL' },
                { name: 'Huyện Hoài Đức', code: 'HHD' },
                { name: 'Huyện Mê Linh', code: 'HML' },
                { name: 'Huyện Mỹ Đức', code: 'HMD' },
                { name: 'Huyện Phú Xuyên', code: 'HPX' },
                { name: 'Huyện Phúc Thọ', code: 'HPT' },
                { name: 'Huyện Quốc Oai', code: 'HQO' },
                { name: 'Huyện Sóc Sơn', code: 'HSS' },
                { name: 'Huyện Thạch Thất', code: 'HTT' },
                { name: 'Huyện Thanh Oai', code: 'HTO' },
                { name: 'Huyện Thanh Trì', code: 'HTR' },
                { name: 'Huyện Thường Tín', code: 'HTTin' },
                { name: 'Huyện Ứng Hòa', code: 'HUH' },
                { name: 'Thị xã Sơn Tây', code: 'TXST' }
            ]
        },
        {
            name: 'Đà Nẵng',
            code: 'DN',
            districts: [
                { name: 'Quận Hải Châu', code: 'QHC' },
                { name: 'Quận Thanh Khê', code: 'QTK' },
                { name: 'Quận Sơn Trà', code: 'QST' },
                { name: 'Quận Ngũ Hành Sơn', code: 'QNHS' },
                { name: 'Quận Liên Chiểu', code: 'QLC' },
                { name: 'Quận Cẩm Lệ', code: 'QCL' },
                { name: 'Huyện Hòa Vang', code: 'HHV' },
                { name: 'Huyện Hoàng Sa', code: 'HHS' }
            ]
        },
        {
            name: 'Cần Thơ',
            code: 'CT',
            districts: [
                { name: 'Quận Ninh Kiều', code: 'QNK' },
                { name: 'Quận Ô Môn', code: 'QOM' },
                { name: 'Quận Bình Thủy', code: 'QBT' },
                { name: 'Quận Cái Răng', code: 'QCR' },
                { name: 'Quận Thốt Nốt', code: 'QTN' },
                { name: 'Huyện Vĩnh Thạnh', code: 'HVT' },
                { name: 'Huyện Cờ Đỏ', code: 'HCD' },
                { name: 'Huyện Phong Điền', code: 'HPD' },
                { name: 'Huyện Thới Lai', code: 'HTL' }
            ]
        },
        {
            name: 'Hải Phòng',
            code: 'HP',
            districts: [
                { name: 'Quận Hồng Bàng', code: 'QHB' },
                { name: 'Quận Ngô Quyền', code: 'QNQ' },
                { name: 'Quận Lê Chân', code: 'QLC' },
                { name: 'Quận Hải An', code: 'QHA' },
                { name: 'Quận Kiến An', code: 'QKA' },
                { name: 'Quận Đồ Sơn', code: 'QDS' },
                { name: 'Quận Dương Kinh', code: 'QDK' },
                { name: 'Huyện Thuỷ Nguyên', code: 'HTN' },
                { name: 'Huyện An Dương', code: 'HAD' },
                { name: 'Huyện An Lão', code: 'HAL' },
                { name: 'Huyện Kiến Thuỵ', code: 'HKT' },
                { name: 'Huyện Tiên Lãng', code: 'HTL' },
                { name: 'Huyện Vĩnh Bảo', code: 'HVB' },
                { name: 'Huyện Cát Hải', code: 'HCH' },
                { name: 'Huyện Bạch Long Vĩ', code: 'HBLV' }
            ]
        },
        // Thêm các tỉnh khác (rút gọn để file không quá dài)
        { name: 'An Giang', code: 'AG', districts: [{ name: 'Thành phố Long Xuyên', code: 'TPLX' }, { name: 'Thành phố Châu Đốc', code: 'TPCD' }] },
        { name: 'Bà Rịa - Vũng Tàu', code: 'BRVT', districts: [{ name: 'Thành phố Vũng Tàu', code: 'TPVT' }, { name: 'Thành phố Bà Rịa', code: 'TPBR' }] },
        { name: 'Bắc Giang', code: 'BG', districts: [{ name: 'Thành phố Bắc Giang', code: 'TPBG' }] },
        { name: 'Bắc Kạn', code: 'BK', districts: [{ name: 'Thành phố Bắc Kạn', code: 'TPBK' }] },
        { name: 'Bạc Liêu', code: 'BL', districts: [{ name: 'Thành phố Bạc Liêu', code: 'TPBL' }] },
        { name: 'Bắc Ninh', code: 'BN', districts: [{ name: 'Thành phố Bắc Ninh', code: 'TPBN' }] },
        { name: 'Bến Tre', code: 'BT', districts: [{ name: 'Thành phố Bến Tre', code: 'TPBT' }] },
        { name: 'Bình Định', code: 'BD', districts: [{ name: 'Thành phố Quy Nhơn', code: 'TPQN' }] },
        { name: 'Bình Dương', code: 'BDuong', districts: [{ name: 'Thành phố Thủ Dầu Một', code: 'TPTDM' }, { name: 'Thành phố Thuận An', code: 'TPTA' }, { name: 'Thành phố Dĩ An', code: 'TPDA' }] },
        { name: 'Bình Phước', code: 'BP', districts: [{ name: 'Thành phố Đồng Xoài', code: 'TPDX' }] },
        { name: 'Bình Thuận', code: 'BTh', districts: [{ name: 'Thành phố Phan Thiết', code: 'TPPT' }] },
        { name: 'Cà Mau', code: 'CM', districts: [{ name: 'Thành phố Cà Mau', code: 'TPCM' }] },
        { name: 'Cao Bằng', code: 'CB', districts: [{ name: 'Thành phố Cao Bằng', code: 'TPCB' }] },
        { name: 'Đắk Lắk', code: 'DL', districts: [{ name: 'Thành phố Buôn Ma Thuột', code: 'TPBMT' }] },
        { name: 'Đắk Nông', code: 'DN2', districts: [{ name: 'Thành phố Gia Nghĩa', code: 'TPGN' }] },
        { name: 'Điện Biên', code: 'DB', districts: [{ name: 'Thành phố Điện Biên Phủ', code: 'TPDBP' }] },
        { name: 'Đồng Nai', code: 'DNai', districts: [{ name: 'Thành phố Biên Hòa', code: 'TPBH' }, { name: 'Thành phố Long Khánh', code: 'TPLK' }] },
        { name: 'Đồng Tháp', code: 'DT', districts: [{ name: 'Thành phố Cao Lãnh', code: 'TPCL' }, { name: 'Thành phố Sa Đéc', code: 'TPSD' }] },
        { name: 'Gia Lai', code: 'GL', districts: [{ name: 'Thành phố Pleiku', code: 'TPP' }] },
        { name: 'Hà Giang', code: 'HG', districts: [{ name: 'Thành phố Hà Giang', code: 'TPHG' }] },
        { name: 'Hà Nam', code: 'HNam', districts: [{ name: 'Thành phố Phủ Lý', code: 'TPPL' }] },
        { name: 'Hà Tĩnh', code: 'HT', districts: [{ name: 'Thành phố Hà Tĩnh', code: 'TPHT' }] },
        { name: 'Hải Dương', code: 'HD', districts: [{ name: 'Thành phố Hải Dương', code: 'TPHD' }, { name: 'Thành phố Chí Linh', code: 'TPCL' }] },
        { name: 'Hậu Giang', code: 'HGiang', districts: [{ name: 'Thành phố Vị Thanh', code: 'TPVT' }] },
        { name: 'Hòa Bình', code: 'HB', districts: [{ name: 'Thành phố Hòa Bình', code: 'TPHB' }] },
        { name: 'Hưng Yên', code: 'HY', districts: [{ name: 'Thành phố Hưng Yên', code: 'TPHY' }] },
        { name: 'Khánh Hòa', code: 'KH', districts: [{ name: 'Thành phố Nha Trang', code: 'TPNT' }, { name: 'Thành phố Cam Ranh', code: 'TPCR' }] },
        { name: 'Kiên Giang', code: 'KG', districts: [{ name: 'Thành phố Rạch Giá', code: 'TPRG' }, { name: 'Thành phố Hà Tiên', code: 'TPHT' }] },
        { name: 'Kon Tum', code: 'KT', districts: [{ name: 'Thành phố Kon Tum', code: 'TPKT' }] },
        { name: 'Lai Châu', code: 'LC', districts: [{ name: 'Thành phố Lai Châu', code: 'TPLC' }] },
        { name: 'Lâm Đồng', code: 'LD', districts: [{ name: 'Thành phố Đà Lạt', code: 'TPDL' }, { name: 'Thành phố Bảo Lộc', code: 'TPBL' }] },
        { name: 'Lạng Sơn', code: 'LS', districts: [{ name: 'Thành phố Lạng Sơn', code: 'TPLS' }] },
        { name: 'Lào Cai', code: 'LCai', districts: [{ name: 'Thành phố Lào Cai', code: 'TPLC' }] },
        { name: 'Long An', code: 'LA', districts: [{ name: 'Thành phố Tân An', code: 'TPTA' }] },
        { name: 'Nam Định', code: 'ND', districts: [{ name: 'Thành phố Nam Định', code: 'TPND' }] },
        { name: 'Nghệ An', code: 'NA', districts: [{ name: 'Thành phố Vinh', code: 'TPV' }, { name: 'Thị xã Cửa Lò', code: 'TXCL' }] },
        { name: 'Ninh Bình', code: 'NB', districts: [{ name: 'Thành phố Ninh Bình', code: 'TPNB' }, { name: 'Thành phố Tam Điệp', code: 'TPTD' }] },
        { name: 'Ninh Thuận', code: 'NT', districts: [{ name: 'Thành phố Phan Rang-Tháp Chàm', code: 'TPPR' }] },
        { name: 'Phú Thọ', code: 'PT', districts: [{ name: 'Thành phố Việt Trì', code: 'TPVT' }] },
        { name: 'Phú Yên', code: 'PY', districts: [{ name: 'Thành phố Tuy Hòa', code: 'TPTH' }] },
        { name: 'Quảng Bình', code: 'QB', districts: [{ name: 'Thành phố Đồng Hới', code: 'TPDH' }] },
        { name: 'Quảng Nam', code: 'QNam', districts: [{ name: 'Thành phố Tam Kỳ', code: 'TPTK' }, { name: 'Thành phố Hội An', code: 'TPHA' }] },
        { name: 'Quảng Ngãi', code: 'QNgai', districts: [{ name: 'Thành phố Quảng Ngãi', code: 'TPQN' }] },
        { name: 'Quảng Ninh', code: 'QN', districts: [{ name: 'Thành phố Hạ Long', code: 'TPHL' }, { name: 'Thành phố Móng Cái', code: 'TPMC' }, { name: 'Thành phố Cẩm Phả', code: 'TPCP' }] },
        { name: 'Quảng Trị', code: 'QT', districts: [{ name: 'Thành phố Đông Hà', code: 'TPDH' }] },
        { name: 'Sóc Trăng', code: 'ST', districts: [{ name: 'Thành phố Sóc Trăng', code: 'TPST' }] },
        { name: 'Sơn La', code: 'SL', districts: [{ name: 'Thành phố Sơn La', code: 'TPSL' }] },
        { name: 'Tây Ninh', code: 'TN', districts: [{ name: 'Thành phố Tây Ninh', code: 'TPTN' }] },
        { name: 'Thái Bình', code: 'TB', districts: [{ name: 'Thành phố Thái Bình', code: 'TPTB' }] },
        { name: 'Thái Nguyên', code: 'TNguyen', districts: [{ name: 'Thành phố Thái Nguyên', code: 'TPTN' }, { name: 'Thành phố Sông Công', code: 'TPSC' }] },
        { name: 'Thanh Hóa', code: 'TH', districts: [{ name: 'Thành phố Thanh Hóa', code: 'TPTH' }, { name: 'Thành phố Sầm Sơn', code: 'TPSS' }] },
        { name: 'Thừa Thiên Huế', code: 'TTH', districts: [{ name: 'Thành phố Huế', code: 'TPH' }] },
        { name: 'Tiền Giang', code: 'TG', districts: [{ name: 'Thành phố Mỹ Tho', code: 'TPMT' }] },
        { name: 'Trà Vinh', code: 'TV', districts: [{ name: 'Thành phố Trà Vinh', code: 'TPTV' }] },
        { name: 'Tuyên Quang', code: 'TQ', districts: [{ name: 'Thành phố Tuyên Quang', code: 'TPTQ' }] },
        { name: 'Vĩnh Long', code: 'VL', districts: [{ name: 'Thành phố Vĩnh Long', code: 'TPVL' }] },
        { name: 'Vĩnh Phúc', code: 'VP', districts: [{ name: 'Thành phố Vĩnh Yên', code: 'TPVY' }, { name: 'Thành phố Phúc Yên', code: 'TPPY' }] },
        { name: 'Yên Bái', code: 'YB', districts: [{ name: 'Thành phố Yên Bái', code: 'TPYB' }] }
    ];

    constructor() { }

    /**
     * Lấy danh sách tất cả tỉnh thành
     */
    getAllProvinces(): Province[] {
        return this.provinces;
    }

    /**
     * Lấy danh sách quận/huyện theo tên tỉnh
     */
    getDistrictsByProvince(provinceName: string): District[] {
        const province = this.provinces.find(p => p.name === provinceName);
        return province ? province.districts : [];
    }

    /**
     * Lấy tên tỉnh từ code
     */
    getProvinceName(code: string): string {
        const province = this.provinces.find(p => p.code === code);
        return province ? province.name : '';
    }
}
